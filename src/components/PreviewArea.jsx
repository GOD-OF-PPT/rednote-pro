import { useEffect, useState, useMemo } from 'react'
import { ZoomIn, ZoomOut, Maximize } from 'lucide-react'
import CoverCard from './CoverCard'
import ContentCard from './ContentCard'

export default function PreviewArea({ state }) {
  const [pages, setPages] = useState([])
  const [scale, setScale] = useState(0.5) // Default zoom level

  useEffect(() => {
    if (!state.content.trim()) {
      setPages([])
      return
    }

    const paginateContent = () => {
      const maxHeight = 1200
      const shadow = document.createElement('div')
      shadow.style.cssText = `
        position:absolute;
        left:-9999px;
        width:1000px;
        font-size:${state.contentSize}px;
        line-height:${state.lineHeight};
        letter-spacing:${state.letterSpacing}px;
        padding:40px;
        white-space: pre-wrap;
        font-family: ${state.fontFamily};
      `
      document.body.appendChild(shadow)

      const paragraphs = state.content.split('\n').filter(p => p.trim())
      const result = []
      let currentPage = []

      for (const p of paragraphs) {
        shadow.innerHTML = [...currentPage, p].join('<br><br>')
        const h = shadow.offsetHeight
        
        if (h > maxHeight && currentPage.length > 0) {
          result.push(currentPage.join('\n\n'))
          currentPage = [p]
        } else {
          currentPage.push(p)
        }
      }

      if (currentPage.length > 0) {
        result.push(currentPage.join('\n\n'))
      }

      document.body.removeChild(shadow)
      return result
    }

    setPages(paginateContent())
  }, [state.content, state.contentSize, state.lineHeight, state.letterSpacing, state.fontFamily])

  return (
    <div className="flex-1 h-full overflow-hidden  relative flex flex-col">
      {/* Zoom Toolbar */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-white/10 border-2 border-white/20 p-3 rounded-full shadow-2xl backdrop-blur-xl">
        <button onClick={() => setScale(s => Math.max(0.2, s - 0.1))} className="p-2 hover:bg-white/20 rounded-full text-white transition-colors">
          <ZoomOut size={18} />
        </button>
        <span className="text-sm font-bold w-14 text-center text-white">{Math.round(scale * 100)}%</span>
        <button onClick={() => setScale(s => Math.min(1.5, s + 0.1))} className="p-2 hover:bg-white/20 rounded-full text-white transition-colors">
          <ZoomIn size={18} />
        </button>
        <div className="w-px h-5 bg-white/30 mx-1"></div>
        <button onClick={() => setScale(0.5)} className="p-2 hover:bg-white/20 rounded-full text-white transition-colors" title="Reset to 50%">
          <Maximize size={18} />
        </button>
      </div>

      {/* Scrollable Canvas Area */}
      <div className="flex-1 overflow-auto p-12 custom-scrollbar">
        <div 
          className="space-y-12 pb-40 flex flex-col items-center origin-top transition-transform duration-200 ease-out"
          style={{ transform: `scale(${scale})` }}
        >
          <CoverCard state={state} />
          {pages.map((content, i) => (
            <ContentCard key={i} state={state} content={content} pageNum={i + 1} totalPages={pages.length} />
          ))}
        </div>
      </div>
    </div>
  )
}
