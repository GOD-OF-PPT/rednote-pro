# 产品需求文档 (PRD)：RedNote Pro 小红书封面生成器

## 1. 项目概述
本项目旨在开发一个名为 **"RedNote Pro"** 的单文件 HTML 应用。该工具通过数据驱动和前端渲染技术，帮助内容创作者将文本内容实时转化为多张风格统一、排版精美的小红书封面及内页卡片，并支持一键打包下载。

## 2. 用户角色与核心价值
* **目标用户**：小红书博主、新媒体运营、内容创作者。
* **核心价值**：
    * **零设计门槛**：无需 PS，通过预设风格一键生成。
    * **自动化排版**：长文本自动分页，无需手动调整布局。
    * **批量导出**：一次性生成封面和所有内页，打包为 ZIP 下载。

## 3. 用户界面 (UI) 需求
基于主界面截图 (`1000.webp`)，界面分为左侧操作区和右侧预览区。

### 3.1 左侧操作栏 (Control Panel)
操作栏需包含以下模块：

* **顶部栏**：
    * 应用名称显示："RedNote Pro"。
    * **全局功能按钮**：[打包下载] 按钮 (Icon + 文字)，置于显著位置。
* **风格选择模块 (Style Picker)**：
    * 提供预设风格的快速切换按钮。
    * **必需预设风格**：冲击波 (Shockwave)、弥散光 (Diffused)、贴纸风 (Sticker)、手账感 (Hand-drawn)、电影感 (Cinematic)、科技蓝 (Tech Blue)、极简白 (Minimalist)、备忘录 (Memo)、极客黑 (Geek Black)。
* **外观微调模块 (Appearance Tweaks)**：
    * **全局字体**：下拉菜单选择 (如：思源黑体 - 现代/通用)。
    * **字号控制**：
        * 封面字号 (Slider 滑块控制，示例范围 20-100px)。
        * 正文字号 (Slider 滑块控制，示例范围 12-40px)。
    * **颜色自定义**：
        * 背景色 (Color Picker)。
        * 文字色 (Color Picker)。
* **封面配图模块**：
    * 支持上传本地图片。
    * 提供 [删除图片] 按钮。
    * (可选) 遮罩浓度/透明度滑块。
* **内容输入模块 (Content Input)**：
    * **主标题**：输入框 (对应封面大字)。
    * **期数/日期**：输入框 (如 VOL.01 | 2025)。
    * **标签/作者**：输入框 (如 超级全！快收藏！)。
    * **正文内容**：多行文本域 (Textarea)，支持长文本输入。

### 3.2 右侧预览区 (Real-time Preview)
* **实时渲染**：根据左侧输入的数据，实时展示生成的卡片 DOM。
* **布局展示**：
    * **首图 (封面)**：强调主标题，展示大号字体。
    * **次图 (内页)**：展示正文内容，包含页眉/页脚信息 (期数、页码)。
* **响应式**：预览区域需适应屏幕宽度，支持滚动查看所有生成的卡片。

## 4. 技术架构与交互流程
基于交互流程图 (`641.webp`)，系统逻辑如下：

### 4.1 数据响应层 (Data Reactivity)
* **输入监听**：监听用户输入的标题、正文、图片等数据。
* **State 更新**：建立全局 State 对象，当输入变化时触发状态更新。

### 4.2 核心逻辑 (Core Logic) - 智能分页系统
这是本项目的核心算法，用于处理长文本：
1.  **输入内容过长判断**：检测正文内容是否超过单页承载阈值。
2.  **影子节点计算 (Shadow Node Calculation)**：
    * **离屏渲染**：在屏幕外创建一个与实际卡片尺寸一致的容器。
    * **高度测算**：将文本逐段放入“影子节点”，计算内容高度。
3.  **自动切割分页**：
    * 基于测算结果，在文本溢出临界点进行切割。
    * 将内容分配至 Page 1, Page 2, Page 3...
4.  **DOM 生成**：根据分页结果，生成对应数量的 HTML 卡片元素。

### 4.3 渲染与导出流程 (Render & Export)
点击“打包下载”后的自动化流水线：
1.  **遍历卡片**：获取所有已生成的卡片 DOM 节点。
2.  **html2canvas 绘图**：
    * 逐个将 DOM 节点转换为 Canvas 对象。
    * 将 Canvas 导出为 Base64 图片数据。
3.  **JSZip 打包压缩**：
    * 创建一个新的 ZIP 实例。
    * 将所有 Base64 图片添加为 `.png` 文件。
4.  **最终交付**：
    * 生成 Blob 对象。
    * 调用 **FileSaver.js** 触发浏览器下载行为，用户获得 `.ZIP` 文件。

## 5. 功能需求细节

### 5.1 视觉复刻 (Visual Replication)
* **CSS 还原**：需严格复刻参考图中的布局，包括圆角、阴影 (Box-shadow)、内边距 (Padding) 和字体行高 (Line-height)。
* **Tailwind 应用**：强制使用 Tailwind CSS 类名进行样式编写，确保代码简洁。

### 5.2 默认兜底机制
* **初始化状态**：首次加载时，需在输入框内填充默认的占位文案 (如 "阿星最重要的任务...")，以便用户即时看到效果。
* **默认风格**：默认选中 "科技蓝" 或 "极简白" 风格。

## 6. 技术栈强制要求
根据原文档及流程图确认：
* **核心框架**：单文件 HTML (可内嵌 Vue.js CDN 或 Vanilla JS)。
* **样式库**：Tailwind CSS (CDN 引入)。
* **截图引擎**：html2canvas。
* **压缩库**：JSZip。
* **文件保存**：FileSaver.js。
* **图标库**：Lucide Icons (用于界面 UI 图标)。

## 7. 性能与优化要求
* **响应速度**：输入变化到预览更新应在 100ms 内完成。
* **导出质量**：图片导出分辨率为 2x (2160x2880px)，确保高清输出。
* **内存管理**：处理长文本时避免内存泄漏，及时清理影子节点。
* **浏览器兼容**：支持 Chrome、Safari、Edge 最新版本。

## 8. 数据结构设计
```javascript
state = {
  style: 'techblue',           // 当前风格
  coverSize: 48,               // 封面字号
  contentSize: 24,             // 正文字号
  bgColor: '#1e3a8a',          // 背景色
  textColor: '#ffffff',        // 文字色
  coverImage: null,            // 封面图片 Base64
  title: '',                   // 主标题
  volume: '',                  // 期数/日期
  tag: '',                     // 标签/作者
  content: ''                  // 正文内容
}
```

## 9. 分页算法详细说明
1. **创建影子容器**：宽度 1000px，字号与正文一致，行高 1.8。
2. **逐段测量**：将段落逐个添加到影子容器，实时获取 offsetHeight。
3. **阈值判断**：当高度超过 1200px 时，将当前页内容保存，开始新页。
4. **边界处理**：确保每页至少有一段内容，避免空页。

## 10. 附录：核心 Prompt 参考更新
(开发人员可直接使用此 Prompt 给 AI 模型)

> **Role**: Visual Clone Engineer
> **Project**: RedNote Pro - React Web Application
>
> **Input Analysis**:
> 1.  **UI**: Implement a split-screen layout. Left sidebar for controls (Style Picker, Font Sliders, Color Pickers, Text Inputs). Right side for real-time card preview.
> 2.  **Logic**: Implement a "Shadow Node" calculation strategy to detect text overflow and automatically split content into multiple pages (Cover + Content Pages).
>
> **Tech Stack**:
> * React 18+ (Component-based architecture)
> * Tailwind CSS (Styling)
> * html2canvas (DOM to Image)
> * JSZip & FileSaver.js (Batch Download to ZIP)
> * Lucide React (Icons)
>
> **Key Features**:
> * **Data-Driven**: All inputs bound to React state with useState/useEffect.
> * **Style Presets**: Implement distinct CSS classes for styles like "Tech Blue", "Shockwave", "Memo", etc.
> * **Export Flow**: Iterate DOM elements -> html2canvas -> Base64 -> Add to Zip -> Save.
