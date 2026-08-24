@echo off
title Jan Sahayak AI - Platform Launcher

echo ========================================================
echo   Jan Sahayak AI Platform - Starting All Services
echo ========================================================
echo.

echo [1/3] Starting Spring Boot Backend (Port 8081)...
start "Jan Sahayak Spring Boot Backend" /D "%~dp0springboot_backend" cmd /k "mvnw.cmd spring-boot:run"

echo [2/3] Starting Python AI Microservice (Port 8000)...
start "Jan Sahayak Python AI Microservice" /D "%~dp0ai_service" cmd /k "python main.py"

echo [3/3] Starting React Frontend Web Application (Port 3000)...
start "Jan Sahayak React Frontend" /D "%~dp0frontend" cmd /k "npm run dev"

echo.
echo ========================================================
echo   All Services Launched Successfully!
echo.
echo   Frontend : http://localhost:3000
echo   Backend  : http://localhost:8081/api/health
echo   H2 Console : http://localhost:8081/h2-console
echo   AI Engine : http://localhost:8000/docs
echo ========================================================
echo.
pause