# 网站部署指南

本指南将帮助您将个人主页网站部署到互联网上，让其他人可以通过浏览器访问。

## 部署选项概览

| 方案 | 费用 | 难度 | 适合人群 | 推荐度 |
|------|------|------|----------|--------|
| GitHub Pages | 免费 | 简单 | 开发者、学生 | ⭐⭐⭐⭐⭐ |
| Vercel | 免费 | 简单 | 前端开发者 | ⭐⭐⭐⭐⭐ |
| Netlify | 免费 | 简单 | 前端开发者 | ⭐⭐⭐⭐⭐ |
| 云服务器 | 付费 | 中等 | 有服务器经验者 | ⭐⭐⭐ |
| 虚拟主机 | 付费 | 简单 | 普通用户 | ⭐⭐⭐⭐ |

## 方案一：GitHub Pages（推荐）

GitHub Pages 是 GitHub 提供的静态网站托管服务，完全免费且操作简单。

### 步骤 1：创建 GitHub 账号（如已有请跳过）
访问 [github.com](https://github.com) 注册账号

### 步骤 2：创建新仓库
1. 登录 GitHub
2. 点击右上角 "+" → "New repository"
3. 填写仓库信息：
   - Repository name: `personal-website`（或其他名称）
   - Description: 胡贞虎的个人主页
   - 选择 **Public**（必须公开才能使用 GitHub Pages）
   - 勾选 "Add a README file"
4. 点击 "Create repository"

### 步骤 3：上传网站文件
#### 方法 A：使用 GitHub 网页上传
1. 进入刚创建的仓库
2. 点击 "Add file" → "Upload files"
3. 将本地的所有文件拖拽到上传区域
   - index.html
   - style.css
   - script.js
   - README.md
4. 点击 "Commit changes"

#### 方法 B：使用 Git 命令行（推荐）
```bash
# 1. 初始化本地仓库
git init

# 2. 添加所有文件
git add .

# 3. 提交更改
git commit -m "Initial commit: 个人主页网站"

# 4. 关联远程仓库（替换 YOUR_USERNAME 为你的GitHub用户名）
git remote add origin https://github.com/YOUR_USERNAME/personal-website.git

# 5. 推送代码
git branch -M main
git push -u origin main
```

### 步骤 4：启用 GitHub Pages
1. 进入仓库页面
2. 点击 "Settings" → 左侧 "Pages"
3. 在 "Source" 部分选择：
   - Branch: `main`
   - Folder: `/ (root)`
4. 点击 "Save"
5. 等待几分钟，页面会显示您的网站地址（格式：`https://YOUR_USERNAME.github.io/personal-website/`）

### 步骤 5：访问网站
- 您的网站地址：`https://YOUR_USERNAME.github.io/personal-website/`
- 将此链接分享给他人即可访问

## 方案二：Vercel（超简单）

Vercel 是专门为前端开发者打造的部署平台，支持自动部署。

### 步骤 1：注册 Vercel
访问 [vercel.com](https://vercel.com) 使用 GitHub 账号登录

### 步骤 2：导入项目
1. 点击 "Add New" → "Project"
2. 导入你的 GitHub 仓库
3. Vercel 会自动检测项目类型并配置
4. 点击 "Deploy"

### 步骤 3：访问网站
部署完成后会获得一个类似 `https://personal-website.vercel.app` 的域名

## 方案三：Netlify

Netlify 也是一个优秀的静态网站托管平台。

### 步骤 1：注册 Netlify
访问 [netlify.com](https://netlify.com) 使用 GitHub 账号登录

### 步骤 2：拖拽部署（最简单）
1. 进入 Netlify 控制台
2. 将包含网站文件的文件夹拖拽到指定区域
3. Netlify 会自动处理并生成网站链接

### 步骤 3：访问网站
获得类似 `https://your-site-name.netlify.app` 的域名

## 方案四：传统虚拟主机

如果您购买了虚拟主机服务（如阿里云、腾讯云等）：

### 步骤 1：上传文件
使用 FTP 客户端（如 FileZilla）将网站文件上传到虚拟主机的 `public_html` 或 `www` 目录

### 步骤 2：配置域名
1. 将域名解析指向虚拟主机的 IP 地址
2. 在主机控制面板绑定域名
3. 等待 DNS 生效（通常需要几分钟到几小时）

## 方案五：云服务器

如果您有自己的云服务器（如阿里云 ECS、腾讯云 CVM）：

### 步骤 1：安装 Web 服务器
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nginx

# CentOS
sudo yum install nginx
```

### 步骤 2：上传网站文件
```bash
# 将文件上传到服务器
scp -r * user@your-server-ip:/var/www/html/

# 或使用 git
cd /var/www/html
git clone https://github.com/YOUR_USERNAME/personal-website.git
```

### 步骤 3：配置 Nginx
编辑 `/etc/nginx/sites-available/default`：
```nginx
server {
    listen 80;
    server_name your-domain.com;  # 你的域名或服务器IP
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

### 步骤 4：重启 Nginx
```bash
sudo systemctl restart nginx
```

## 自定义域名

### GitHub Pages 自定义域名
1. 在域名注册商处添加 CNAME 记录：
   ```
   类型：CNAME
   主机名：www（或 @）
   值：YOUR_USERNAME.github.io
   ```
2. 在仓库根目录创建 `CNAME` 文件，内容为你的域名
3. 在 GitHub Pages 设置中填写自定义域名

### Vercel/Netlify 自定义域名
在控制台找到域名设置，添加你的域名并按照提示配置 DNS 记录。

## 常见问题

### Q1: 部署后样式或脚本不生效
- 检查文件路径是否正确（相对路径 vs 绝对路径）
- 确保所有文件都已上传
- 清除浏览器缓存后重试

### Q2: 网站访问速度慢
- 使用免费 CDN（如 Cloudflare）
- 压缩图片和静态资源
- 考虑使用国内服务器（如需国内访问）

### Q3: 如何更新网站内容
1. 修改本地文件
2. 提交到 GitHub：`git add . && git commit -m "更新内容" && git push`
3. GitHub Pages/Vercel/Netlify 会自动重新部署

### Q4: 国内访问 GitHub Pages 可能较慢
- 使用 Vercel 或 Netlify（有更好的国内访问速度）
- 考虑购买国内云服务
- 使用 Cloudflare CDN 加速

## 推荐方案

对于个人展示网站，**推荐使用 GitHub Pages**，因为：
1. **完全免费**
2. **操作简单**，无需服务器知识
3. **与代码管理集成**，方便更新维护
4. **支持自定义域名**
5. **自动 HTTPS**，安全可靠

## 后续维护

1. **内容更新**：修改本地文件后，推送到 GitHub 即可自动更新
2. **访问统计**：可添加 Google Analytics 或百度统计
3. **SEO 优化**：确保 `<title>`、`<meta>` 标签设置合理
4. **移动端适配**：网站已具备响应式设计，无需额外调整

## 联系支持

如有部署问题，可参考：
- [GitHub Pages 官方文档](https://docs.github.com/cn/pages)
- [Vercel 官方文档](https://vercel.com/docs)
- [Netlify 官方文档](https://docs.netlify.com)

---

**立即开始部署**：建议从 [GitHub Pages](#方案一github-pages推荐) 开始，这是最简单快捷的方式！