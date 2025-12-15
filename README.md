# RedNote Pro - 小红书封面生成器

一个基于 React 的单页应用，帮助内容创作者快速生成小红书风格的封面和内页卡片。

## 功能特性

- ✅ 9种预设风格（冲击波、弥散光、贴纸风、手账感、电影感、科技蓝、极简白、备忘录、极客黑）
- ✅ 实时预览
- ✅ 智能分页算法（自动处理长文本）
- ✅ 自定义字体大小和颜色
- ✅ 封面配图上传
- ✅ 一键打包下载为 ZIP

## 技术栈

- React 18
- Vite
- Tailwind CSS
- html2canvas (DOM转图片)
- JSZip (批量打包)
- Lucide React (图标)

## 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

## 项目结构

```
src/
├── App.jsx              # 主应用组件
├── main.jsx             # 入口文件
├── index.css            # 全局样式
└── components/
    ├── ControlPanel.jsx # 左侧控制面板
    ├── PreviewArea.jsx  # 右侧预览区域
    ├── CoverCard.jsx    # 封面卡片
    └── ContentCard.jsx  # 内容卡片
```

## 核心算法

### 智能分页系统
使用"影子节点"技术实时计算文本高度：
1. 创建离屏 DOM 容器
2. 逐段添加内容并测量高度
3. 超过阈值时自动切割分页
4. 生成对应数量的卡片

## 使用说明

1. 选择风格预设
2. 调整字体大小和颜色
3. 上传封面图片（可选）
4. 输入标题、期数、标签和正文
5. 实时预览生成效果
6. 点击"打包下载"导出所有卡片
