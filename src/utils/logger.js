/**
 * Enhanced Logger Utility
 * - Includes caller file:line info in console when in debug mode
 * - Prints full error stack traces for `error()` logs
 * - Writes same formatted messages to daily log files when enabled
 */

const fs = require('fs')
const path = require('path')

// Log levels with priorities (higher number = higher severity)
const LOG_LEVELS = {
    DEBUG: 0,
    INFO: 1,
    WARN: 2,
    ERROR: 3
}

// Determine current log level from environment
const getCurrentLogLevel = () => {
    const envLevel = (process.env.LOG_LEVEL || 'info').toUpperCase()
    return LOG_LEVELS[envLevel] !== undefined ? LOG_LEVELS[envLevel] : LOG_LEVELS.INFO
}

// Debug mode flag: explicit or via LOG_LEVEL=DEBUG
const isDebugMode = () => {
    return (process.env.DEBUG && process.env.DEBUG.toLowerCase() === 'true') || (process.env.LOG_LEVEL && process.env.LOG_LEVEL.toUpperCase() === 'DEBUG')
}

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, '../../logs')
const ensureLogsDirectory = () => {
    if (!fs.existsSync(logsDir)) {
        fs.mkdirSync(logsDir, { recursive: true })
    }
}

// Get today's log file path
const getTodayLogFile = () => {
    const today = new Date().toISOString().split('T')[0]
    return path.join(logsDir, `${today}.log`)
}

const getTimestamp = () => new Date().toISOString()

// Extract stack lines and find first caller outside this logger module
const getStackLines = () => {
    const oldLimit = Error.stackTraceLimit
    Error.stackTraceLimit = 50
    const err = new Error()
    const stack = err.stack || ''
    Error.stackTraceLimit = oldLimit
    return stack.split('\n').slice(1) // remove 'Error' first line
}

const parseStackLine = (line) => {
    // Possible formats:
    // ' at functionName (filePath:line:col)'
    // ' at filePath:line:col'
    const withFunc = /\s*at\s+(.*) \((.*):(\d+):(\d+)\)/
    const noFunc = /\s*at\s+(.*):(\d+):(\d+)/
    let m = line.match(withFunc)
    if (m) {
        return { func: m[1], file: m[2], line: parseInt(m[3], 10), col: parseInt(m[4], 10) }
    }
    m = line.match(noFunc)
    if (m) {
        return { func: '<anonymous>', file: m[1], line: parseInt(m[2], 10), col: parseInt(m[3], 10) }
    }
    return null
}

const getCallerInfo = () => {
    const lines = getStackLines()
    const thisFileBase = path.basename(__filename)
    for (const l of lines) {
        if (!l.includes(thisFileBase)) {
            const parsed = parseStackLine(l)
            if (parsed) return parsed
        }
    }
    return null
}

const formatLog = (level, module, message, data = null, location = null, stack = null) => {
    const timestamp = getTimestamp()
    const locStr = location ? ` [${path.basename(location.file)}:${location.line}]` : ''
    const base = `[${timestamp}] [${level}] [${module}]${locStr} - ${message}`
    let extras = ''
    if (data) {
        try {
            extras += ` | ${typeof data === 'string' ? data : JSON.stringify(data)}`
        } catch (e) {
            extras += ` | [Unserializable Data]`
        }
    }
    if (stack) extras += `\n${stack}`
    return base + extras
}

// Write log to file
const writeToFile = (formattedLog) => {
    if (process.env.LOG_FILE === 'true' || process.env.LOG_FILE === 'True') {
        try {
            ensureLogsDirectory()
            const logFile = getTodayLogFile()
            fs.appendFileSync(logFile, formattedLog + '\n', 'utf8')
        } catch (error) {
            // If logging to file fails, fallback to console but do not throw
            console.error('Failed to write to log file:', error.message)
        }
    }
}

// Check if log should be printed based on current level
const shouldLog = (messageLevel) => messageLevel >= getCurrentLogLevel()

const logger = {
    debug: (module, message, data = null) => {
        if (!shouldLog(LOG_LEVELS.DEBUG)) return
        const location = isDebugMode() ? getCallerInfo() : null
        const formatted = formatLog('DEBUG', module, message, data, location)
        console.log('\x1b[36m%s\x1b[0m', formatted)
        writeToFile(formatted)
    },
    info: (module, message, data = null) => {
        if (!shouldLog(LOG_LEVELS.INFO)) return
        const location = isDebugMode() ? getCallerInfo() : null
        const formatted = formatLog('INFO', module, message, data, location)
        console.log('\x1b[32m%s\x1b[0m', formatted)
        writeToFile(formatted)
    },
    warn: (module, message, data = null) => {
        if (!shouldLog(LOG_LEVELS.WARN)) return
        const location = isDebugMode() ? getCallerInfo() : null
        const formatted = formatLog('WARN', module, message, data, location)
        console.warn('\x1b[33m%s\x1b[0m', formatted)
        writeToFile(formatted)
    },
    error: (module, message, data = null) => {
        if (!shouldLog(LOG_LEVELS.ERROR)) return

        // Determine if an Error instance was passed
        let err = null
        if (message instanceof Error) {
            err = message
            message = err.message
        } else if (data instanceof Error) {
            err = data
            data = null
        }

        // Always include caller info and full stack for error logs
        const location = getCallerInfo()
        const stackStr = err ? (err.stack || String(err)) : getStackLines().join('\n')
        const formatted = formatLog('ERROR', module, message, data, location, stackStr)
        console.error('\x1b[31m%s\x1b[0m', formatted)
        writeToFile(formatted)
    }
}

// Initialize logs directory on module load
ensureLogsDirectory()

module.exports = logger
