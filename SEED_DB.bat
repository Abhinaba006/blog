@echo off
echo Seeding Test Data into Database...
echo.

node seedDatabase.js

if %errorlevel% equ 0 (
    echo.
    echo Database seeding completed successfully!
    echo You can now use the login credentials shown above for testing.
) else (
    echo.
    echo Database seeding failed!
    pause
)
