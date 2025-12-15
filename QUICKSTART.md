# 快速开始指南

## 安装与运行

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 打开浏览器访问
# http://localhost:5173
```

## 构建生产版本

```bash
npm run build
npm run preview
```

## 项目文件说明

### 核心文件
- `src/App.jsx` - 主应用，管理全局状态
- `src/components/ControlPanel.jsx` - 左侧控制面板
- `src/components/PreviewArea.jsx` - 右侧预览区（含分页逻辑）
- `src/components/CoverCard.jsx` - 封面卡片组件
- `src/components/ContentCard.jsx` - 内容卡片组件

### 配置文件
- `package.json` - 依赖管理
- `vite.config.js` - Vite 配置
- `tailwind.config.js` - Tailwind CSS 配置
- `postcss.config.js` - PostCSS 配置

### 文档
- `requirements.md` - 完整需求文档
- `FLOW_VALIDATION.md` - 交互流程验证
- `README.md` - 项目说明

## 使用流程

1. **选择风格** - 点击风格按钮切换预设
2. **调整字体** - 拖动滑块调整封面和正文字号
3. **自定义颜色** - 使用颜色选择器修改背景和文字色
4. **上传图片** - 选择封面配图（可选）
5. **输入内容** - 填写标题、期数、标签和正文
6. **实时预览** - 右侧自动生成卡片预览
7. **导出下载** - 点击"打包下载"获取 ZIP 文件

## 技术亮点

- **智能分页**：自动计算文本高度，无需手动分页
- **实时渲染**：所有修改即时反映在预览区
- **高清导出**：2x 分辨率确保打印质量
- **零配置**：开箱即用，无需复杂设置
