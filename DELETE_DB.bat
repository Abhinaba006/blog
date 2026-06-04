@echo off
echo Deleting Blog Database...
echo.

node deleteDb.js

if %errorlevel% equ 0 (
    echo.
    echo Database deletion completed successfully!
) else (
    echo.
    echo Database deletion failed!
    pause
)
