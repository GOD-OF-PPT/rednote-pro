# RedNote Pro (RedNote Pages) - Project Context

## Project Overview
**RedNote Pro** is a React-based Single Page Application (SPA) designed to help content creators generate aesthetic "Xiaohongshu" (RedNote) style covers and content cards. It allows users to input text and images, offering real-time previews and a "smart pagination" feature that automatically splits long text into multiple aesthetic cards.

**Primary Goal:** Enable "zero-design" creation of professional-looking social media carousels.

## Tech Stack
*   **Framework:** React 18
*   **Build Tool:** Vite
*   **Styling:** Tailwind CSS
*   **Icons:** Lucide React
*   **Core Libraries:**
    *   `html2canvas`: Capturing DOM elements as images.
    *   `jszip`: Packaging multiple images into a downloadable ZIP.
    *   `file-saver`: Triggering the file download.

## Project Structure
The project appears to be initialized in the root, with a potential duplicate or submodule in `rednote-pro/`. **We treat the root directory as the primary workspace.**

```text
/
├── src/
│   ├── main.jsx             # Entry point
│   ├── App.jsx              # Main application state & layout
│   ├── index.css            # Global styles (Tailwind directives)
│   └── components/
│       ├── ControlPanel.jsx # Left sidebar: inputs, style picker, sliders
│       ├── PreviewArea.jsx  # Right side: real-time rendering of cards
│       ├── CoverCard.jsx    # The first card (Title, big font, cover image)
│       └── ContentCard.jsx  # Subsequent cards (Paginated text body)
├── public/                  # Static assets
├── index.html               # HTML entry
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── package.json             # Dependencies and scripts
└── requirements.md          # Detailed PRD and algorithmic logic
```

## Key Features & Logic

### 1. Smart Pagination ("Shadow Node" Algorithm)
To handle long text that exceeds one card:
*   A hidden "shadow" container is created off-screen with the same width and font styling as the card.
*   Text is added paragraph by paragraph (or line by line) to this shadow node.
*   The algorithm measures the height; if it exceeds the card's safe area, it cuts the text, creates a new page, and continues.
*   **Goal:** Ensure no text is cut off and layout remains aesthetic automatically.

### 2. Export Pipeline
*   **Trigger:** "Download" button.
*   **Process:** Iterates through the rendered card DOM elements -> converts each to Canvas (html2canvas) -> converts to PNG Blob -> adds to ZIP (JSZip) -> triggers download (FileSaver).

### 3. Visual Styles
*   **Presets:** 9 distinct styles (e.g., Shockwave, Tech Blue, Minimalist).
*   **Customization:** Users can fine-tune font sizes, colors, and background images.
*   **Design Philosophy:** Guided by `frontend-design.md` to avoid "generic AI" looks, aiming for bold, production-grade aesthetics.

## Development Workflow

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Runs usually at `http://localhost:5173`.

### Production Build
```bash
npm run build
```

## Notes for AI Agent
*   **Duplicate Folder:** Be aware of the `rednote-pro/` folder. Unless specified, work on the files in the **root** `src/` directory.
*   **Conventions:**
    *   Use functional components with Hooks (`useState`, `useEffect`).
    *   Style primarily with Tailwind CSS utility classes.
    *   Keep components modular (Control vs. Preview).
