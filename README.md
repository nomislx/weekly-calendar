# 周历 Weekly Calendar
![周历生成效果](preview.png)

自用纯前端工具，传上来以防有人也需要

## ✨ 功能介绍

- 上传个人照片，生成 1:1 周历图片，导出图片格式为1080×1080像素的PNG。
- 4:3 照片区域，支持缩放和位置调整。
- 自动生成周一至周日的日期。
- 自动显示节日、节气及相关调休信息。
- 支持个性化留言和留言文字颜色调整。
- 支持 JPG、PNG、WebP、GIF、HEIC 等图片格式。
- 支持手机和桌面浏览器使用。

## 🖼️ 使用方法

1. 打开[周历生成器](https://nomislx.github.io/weekly-calendar/)。
2. 点击上传照片。
3. 如果需要，调整照片位置和缩放比例。
4. 编辑底部留言。
5. 检查日期、节日和节气信息。
6. 导出周历图片，保存到自己的设备。

## 🔒 隐私说明

本工具采用浏览器本地处理方式：

- 上传的照片在浏览器中读取和处理。
- 照片不会上传到项目服务器。
- 周历图片在本地生成并导出。

请注意：使用过程中加载的第三方字体等外部资源，仍可能产生相应的网络请求。

## 🛠️ 技术栈

- React
- Vite
- html-to-image
- heic2any
- GitHub Pages

## 💻 本地运行

如果你希望在本地运行或参与修改项目，可以按照以下步骤操作。

**环境要求：** Node.js 和 npm。

```bash
# 克隆项目
git clone https://github.com/nomislx/weekly-calendar.git

# 进入项目目录
cd weekly-calendar

# 安装依赖
npm install

# 启动本地开发服务器
npm run dev
```

开发完成后，可以运行：

```bash
npm run build
```

构建生成的文件会保存在 `dist` 目录中。
