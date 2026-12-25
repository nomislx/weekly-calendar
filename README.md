# 周历 Weekly Calendar
![周历生成效果](preview.png)

一个可以将个人照片制作成每周日历图片的在线小工具。

上传一张喜欢的照片，调整画面，添加每周日期和专属留言，即可生成一张 1:1 的高清周历图片。

希望让每一周不只是日历上的日期，也成为值得记录的生活片段。

**在线使用：** [周历生成器](https://nomislx.github.io/weekly-calendar/)

---

## ✨ 功能介绍

- **照片自定义**：上传个人照片，自由调整照片的位置和缩放比例。
- **每周日历**：自动生成周一至周日的日期信息。
- **节日与节气**：自动显示相关传统节日、节气及法定节假日调休信息。
- **个性化留言**：在预览画面中直接编辑留言，并调整文字颜色。
- **多种图片格式**：支持 JPG、PNG、WebP、GIF、HEIC、HEIF 等常见图片格式。
- **高清导出**：生成 1080 × 1080 像素的 PNG 图片。
- **跨设备使用**：支持桌面和移动端浏览器。

## 🖼️ 使用方法

1. 打开[周历生成器](https://nomislx.github.io/weekly-calendar/)。
2. 上传一张喜欢的照片。
3. 调整照片的位置和显示比例。
4. 编辑周历下方的留言内容。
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

## 📁 项目地址

GitHub：  
https://github.com/nomislx/weekly-calendar

在线体验：  
https://nomislx.github.io/weekly-calendar/

---

*用照片记录生活，用周历收藏每一周。*
