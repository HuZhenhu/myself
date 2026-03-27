@echo off
chcp 65001 >nul
echo ========================================
echo    Git 仓库初始化助手
echo ========================================
echo.
echo 此脚本将帮助您初始化 Git 仓库并推送到 GitHub。
echo 在开始前，请确保：
echo 1. 已安装 Git (下载: https://git-scm.com/)
echo 2. 已有 GitHub 账号
echo 3. 已在 GitHub 创建新仓库
echo.
echo 按任意键继续，或按 Ctrl+C 退出...
pause >nul
echo.

REM 检查是否已安装 Git
git --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 未检测到 Git，请先安装 Git
    echo 下载地址: https://git-scm.com/downloads
    pause
    exit /b 1
)

REM 检查是否已是 Git 仓库
if exist ".git" (
    echo ⚠️  当前目录已经是 Git 仓库
    echo 是否继续？(y/n)
    set /p continue=
    if /i not "%continue%"=="y" exit /b 0
)

echo 🔍 检测到 Git 版本：
git --version
echo.

REM 初始化 Git 仓库
echo 📦 初始化 Git 仓库...
git init
if errorlevel 1 (
    echo ❌ Git 初始化失败
    pause
    exit /b 1
)

REM 添加文件
echo 📄 添加所有文件到暂存区...
git add .
if errorlevel 1 (
    echo ❌ 添加文件失败
    pause
    exit /b 1
)

REM 提交更改
echo 💾 提交更改...
git commit -m "Initial commit: 胡贞虎个人主页网站"
if errorlevel 1 (
    echo ❌ 提交失败
    pause
    exit /b 1
)

echo.
echo ========================================
echo    GitHub 远程仓库配置
echo ========================================
echo.
echo 请提供以下信息：
echo.

set /p github_username="👉 请输入您的 GitHub 用户名: "
set /p repo_name="👉 请输入 GitHub 仓库名 (如: personal-website): "

if "%github_username%"=="" (
    echo ❌ 用户名不能为空
    pause
    exit /b 1
)

if "%repo_name%"=="" (
    echo ❌ 仓库名不能为空
    pause
    exit /b 1
)

REM 添加远程仓库
echo 🌐 添加远程仓库...
git remote add origin https://github.com/%github_username%/%repo_name%.git
if errorlevel 1 (
    echo ❌ 添加远程仓库失败
    pause
    exit /b 1
)

REM 重命名主分支
echo 🔀 重命名主分支为 main...
git branch -M main

REM 推送到远程
echo 🚀 推送到 GitHub...
git push -u origin main
if errorlevel 1 (
    echo ❌ 推送失败
    echo.
    echo 可能的原因：
    echo 1. 远程仓库不存在，请先在 GitHub 创建仓库
    echo 2. 网络连接问题
    echo 3. 认证失败
    echo.
    echo 请手动执行以下命令：
    echo git push -u origin main
    pause
    exit /b 1
)

echo.
echo ✅ 恭喜！Git 仓库已成功初始化并推送到 GitHub
echo.
echo 📍 下一步操作：
echo 1. 访问 https://github.com/%github_username%/%repo_name%
echo 2. 点击 Settings → Pages
echo 3. 在 Source 部分选择 main 分支
echo 4. 点击 Save
echo 5. 等待几分钟后访问：https://%github_username%.github.io/%repo_name%/
echo.
echo 详细步骤请查看 DEPLOYMENT.md 文件
echo.
pause