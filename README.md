# React Pro - 智能图片探索平台

这是一个基于 React 生态系统的现代化图片流应用，集成了 OpenAI 的视觉能力，提供智能图片推荐和探索体验。

## ✨ 功能特性

- **瀑布流布局**: 采用高性能的瀑布流展示图片，支持无限滚动加载，提供流畅的浏览体验。
- **AI 智能交互**: 集成 OpenAI GPT-4o 模型，支持对图片进行智能分析和推荐。
- **多语言支持**: 内置中英文切换功能，自动检测浏览器语言，支持一键切换。
- **个性化主题**: 支持深色模式 (Dark Mode)、浅色模式及跟随系统自动切换。
- **响应式设计**: 完美适配桌面端和移动端设备。
- **用户系统**: 包含完整的登录、注册流程，集成滑块验证码增强安全性。
- **图片交互**: 支持图片点赞、分享、下载及全屏预览。

## 🛠️ 技术栈

- **核心框架**: React 18, Vite
- **状态管理**: Redux Toolkit, Redux Persist
- **路由**: React Router DOM v6
- **样式**: Tailwind CSS, Sass, PostCSS
- **UI 组件**: Ant Design, Material UI, React Icons
- **网络请求**: Axios
- **AI 集成**: OpenAI SDK
- **国际化**: i18next, react-i18next

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/your-username/react-pro.git
cd react-pro
```

### 2. 安装依赖

```bash
npm install
# 或者
yarn install
# 或者
pnpm install
```

### 3. 配置环境变量

复制 `.env.example` 文件并重命名为 `.env.development`：

```bash
cp .env.example .env.development
```

编辑 `.env.development` 文件，填入您的 OpenAI API Key：

```properties
VITE_BASE_API = '/api'
VITE_OPENAI_KEY = 'your-openai-api-key-here'
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:5173` 即可预览项目。

## 📦 构建部署

```bash
npm run build
```

构建产物将输出到 `dist` 目录。

## ⚠️ 注意事项

- 本项目依赖 OpenAI API，请确保您的网络环境可以访问 OpenAI 服务。
- 为了安全起见，请勿将包含真实 API Key 的 `.env` 文件提交到版本控制系统。

## 📄 许可证

MIT License
