@echo off
title Jan Sahayak AI - Java Spring Boot 3 Backend
echo ========================================================
echo   Jan Sahayak AI - Starting Java Spring Boot 3 Backend
echo ========================================================
echo.
cd /d "%~dp0springboot_backend"
apache-maven-3.9.6\bin\mvn.cmd spring-boot:run
pause
