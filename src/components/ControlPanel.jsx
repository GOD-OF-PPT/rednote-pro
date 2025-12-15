import { useState } from 'react'
import { Download, AlignLeft, AlignCenter, AlignRight, AlignJustify, Type, Smartphone, LayoutTemplate } from 'lucide-react'
import html2canvas from 'html2canvas'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'

const STYLE_LABELS = {
  shockwave: 'Shockwave',
  diffused: 'Diffused',
  sticker: 'Sticker',
  handdrawn: 'Handdrawn',
  cinematic: 'Cinematic',
  techblue: 'Tech Blue',
  minimalist: 'Minimalist',
  memo: 'Memo',
  geek: 'Geek'
}


const STYLES = {
  shockwave: { bg: '#ccff00', text: '#000000' },
  diffused: { bg: '#f093fb', text: '#ffffff' },
  sticker: { bg: '#fef3c7', text: '#92400e' },
  handdrawn: { bg: '#fce7f3', text: '#831843' },
  cinematic: { bg: '#203a43', text: '#ffffff' },
  techblue: { bg: '#1e3a8a', text: '#ffffff' },
  minimalist: { bg: '#ffffff', text: '#000000' },
  memo: { bg: '#fef9e7', text: '#4a5568' },
  geek: { bg: '#000000', text: '#00ff00' }
}

const FONTS = [
  { name: 'Noto Sans SC', value: 'Noto Sans SC' },
  { name: 'ZCOOL KuaiLe', value: 'ZCOOL KuaiLe' },
  { name: 'Space Grotesk', value: 'Space Grotesk' },
  { name: 'DM Sans', value: 'DM Sans' },
  { name: 'System Default', value: 'sans-serif' }
]

export default function ControlPanel({ state, updateState, setStyle, styles }) {
  const [isExporting, setIsExporting] = useState(false)

  const handleStyleChange = (key) => {
    setStyle(key)
    // Auto-update colors based on style defaults for better UX
    if (STYLES[key]) {
      updateState({ 
        bgColor: STYLES[key].bg,
        textColor: STYLES[key].text 
      })
    }
  }


  const exportAll = async () => {
    try {
      setIsExporting(true)
      const cards = document.querySelectorAll('.card-container')
      if (cards.length === 0) {
        alert('没有可导出的卡片')
        return
      }
      
      const zip = new JSZip()
      
      for (let i = 0; i < cards.length; i++) {
        const canvas = await html2canvas(cards[i], { 
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: null,
          logging: true,
          width: 1080,
          height: 1440,
          windowWidth: 1080,
          windowHeight: 1440,
          onclone: (clonedDoc) => {
            const clonedCards = clonedDoc.querySelectorAll('.card-container')
            clonedCards.forEach((card, idx) => {
              const originalCard = cards[idx]
              const bgColor = window.getComputedStyle(originalCard).backgroundColor
              card.style.backgroundColor = bgColor
            })
          }
        })
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png', 1.0))
        zip.file(`rednote-${i === 0 ? 'cover' : 'page-' + i}.png`, blob)
      }
      
      const content = await zip.generateAsync({ type: 'blob' })
      saveAs(content, 'rednote-pro-export.zip')
    } catch (error) {
      console.error('Export failed:', error)
      alert('导出失败，请重试')
    } finally {
      setIsExporting(false)
    }
  }

  const uploadImage = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (ev) => updateState({ coverImage: ev.target.result })
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="w-[420px] h-full bg-[var(--bg-panel)] border-r border-[var(--border-subtle)] overflow-y-auto no-scrollbar flex flex-col relative z-10 shadow-2xl">
      {/* Header */}
      <div className="p-8 pb-4 border-b border-[var(--border-subtle)] sticky top-0 bg-[var(--bg-panel)]/95 backdrop-blur z-20">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold tracking-tighter" style={{ fontFamily: 'var(--font-display)' }}>
            RedNote<span className="text-[var(--accent)]">.</span>Pro
          </h1>
          <div className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] border border-[var(--border-subtle)] px-2 py-1 rounded">
            v1.0
          </div>
        </div>
        
        <button 
          onClick={exportAll} 
          disabled={isExporting}
          className="w-full h-12 bg-[var(--accent)] text-[var(--accent-text)] font-bold uppercase tracking-widest text-xs rounded-sm hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all transform active:scale-95"
        >
          <Download size={16} strokeWidth={3} />
          <span>{isExporting ? 'EXPORTING...' : 'DOWNLOAD ASSETS'}</span>
        </button>
      </div>

      <div className="p-8 space-y-10">
        {/* Style Picker - Visual Grid */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-[var(--text-muted)]">
            <LayoutTemplate size={14} />
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em]">Templates</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {Object.keys(styles).map(key => (
              <button
                key={key}
                onClick={() => handleStyleChange(key)}
                className={`
                  relative aspect-[3/4] rounded-lg overflow-hidden border transition-all duration-300 group
                  ${state.style === key 
                    ? 'border-[var(--accent)] ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--bg-panel)] shadow-lg scale-105 z-10' 
                    : 'border-transparent hover:border-gray-600 hover:scale-105 opacity-70 hover:opacity-100'
                  }
                `}
              >
                {/* Visual Preview of the Style */}
                <div className="absolute inset-0 flex flex-col p-2" style={{ background: styles[key].bg, color: styles[key].text }}>
                  <div className="w-8 h-1 rounded-full mb-1 opacity-50" style={{ background: styles[key].text }}></div>
                  <div className="text-[8px] font-bold uppercase tracking-widest leading-none mt-auto">{STYLE_LABELS[key]}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Typography Controls */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-[var(--text-muted)]">
            <Type size={14} />
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em]">Typography</h3>
          </div>
          
          <div className="space-y-6">
            {/* Font Family */}
            <div className="group">
              <select 
                value={state.fontFamily} 
                onChange={(e) => updateState({ fontFamily: e.target.value })}
                className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-main)] px-3 py-2 text-xs rounded-lg focus:border-[var(--accent)] focus:outline-none appearance-none cursor-pointer hover:bg-[#252a33] transition-colors"
              >
                {FONTS.map(f => (
                  <option key={f.value} value={f.value}>{f.name}</option>
                ))}
              </select>
            </div>

            {/* Alignment Toggles */}
            <div className="flex p-1 bg-[var(--bg-input)] rounded-lg border border-[var(--border-subtle)]">
              {[
                { val: 'left', icon: AlignLeft },
                { val: 'center', icon: AlignCenter },
                { val: 'right', icon: AlignRight },
                { val: 'justify', icon: AlignJustify }
              ].map((opt) => (
                <button
                  key={opt.val}
                  onClick={() => updateState({ textAlign: opt.val })}
                  className={`flex-1 py-2 flex justify-center items-center rounded-md transition-all ${
                    state.textAlign === opt.val 
                      ? 'bg-[var(--border-subtle)] text-white shadow-sm' 
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <opt.icon size={16} />
                </button>
              ))}
            </div>
            
            {/* Sliders Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-6">
               <div className="group">
                <div className="flex justify-between text-[10px] mb-2 text-gray-400 uppercase tracking-wider">
                  <span>Title Size</span>
                  <span className="text-[var(--accent)]">{state.coverSize}</span>
                </div>
                <input type="range" min="20" max="150" value={state.coverSize} onChange={(e) => updateState({ coverSize: Number(e.target.value) })} />
              </div>

              <div className="group">
                <div className="flex justify-between text-[10px] mb-2 text-gray-400 uppercase tracking-wider">
                  <span>Body Size</span>
                  <span className="text-[var(--accent)]">{state.contentSize}</span>
                </div>
                <input type="range" min="12" max="60" value={state.contentSize} onChange={(e) => updateState({ contentSize: Number(e.target.value) })} />
              </div>

              <div className="group">
                <div className="flex justify-between text-[10px] mb-2 text-gray-400 uppercase tracking-wider">
                  <span>Line Height</span>
                  <span className="text-[var(--accent)]">{state.lineHeight}</span>
                </div>
                <input type="range" min="1" max="2.5" step="0.1" value={state.lineHeight} onChange={(e) => updateState({ lineHeight: Number(e.target.value) })} />
              </div>

               <div className="group">
                <div className="flex justify-between text-[10px] mb-2 text-gray-400 uppercase tracking-wider">
                  <span>Spacing</span>
                  <span className="text-[var(--accent)]">{state.letterSpacing}</span>
                </div>
                <input type="range" min="-2" max="10" step="0.5" value={state.letterSpacing} onChange={(e) => updateState({ letterSpacing: Number(e.target.value) })} />
              </div>
            </div>
          </div>
        </section>

        {/* Color Palette */}
        <section>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4">Palette</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase text-gray-500 mb-2">Background</label>
              <div className="flex items-center gap-2 bg-[var(--bg-input)] p-1 rounded border border-[var(--border-subtle)]">
                <input 
                  type="color" 
                  value={state.bgColor.startsWith('#') ? state.bgColor : '#1e3a8a'} 
                  onChange={(e) => updateState({ bgColor: e.target.value })} 
                  className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0"
                />
                <span className="text-xs font-mono text-gray-400">{state.bgColor}</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] uppercase text-gray-500 mb-2">Foreground</label>
              <div className="flex items-center gap-2 bg-[var(--bg-input)] p-1 rounded border border-[var(--border-subtle)]">
                <input 
                  type="color" 
                  value={state.textColor} 
                  onChange={(e) => updateState({ textColor: e.target.value })} 
                  className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0"
                />
                <span className="text-xs font-mono text-gray-400">{state.textColor}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Assets */}
        <section>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4">Assets</h3>
          <div className="relative group">
            <input 
              type="file" 
              accept="image/*" 
              onChange={uploadImage} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
            />
            <div className="bg-[var(--bg-input)] border border-dashed border-[var(--border-subtle)] rounded p-4 text-center group-hover:border-[var(--accent)] transition-colors">
              <span className="text-xs text-gray-400 block mb-1">
                {state.coverImage ? 'Replace Image' : 'Upload Cover Image'}
              </span>
              <span className="text-[10px] text-gray-600 uppercase">Supports JPG, PNG</span>
            </div>
          </div>
          {state.coverImage && (
            <div className="mt-4">
               <div className="flex justify-between text-xs mb-2 text-gray-400">
                <span>Image Mask</span>
                <span className="font-mono text-[var(--accent)]">{Math.round(state.maskOpacity * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.1"
                value={state.maskOpacity} 
                onChange={(e) => updateState({ maskOpacity: Number(e.target.value) })} 
              />
              <button 
                onClick={() => updateState({ coverImage: null })} 
                className="mt-4 w-full py-2 text-xs text-red-400 hover:text-red-300 border border-transparent hover:border-red-900/30 rounded"
              >
                Remove Image
              </button>
            </div>
          )}
        </section>

        {/* Content Editor */}
        <section>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4">Content</h3>
          <div className="space-y-4">
            <div>
              <input 
                type="text" 
                value={state.title} 
                onChange={(e) => updateState({ title: e.target.value })} 
                placeholder="Main Title"
                className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-main)] px-4 py-3 text-sm focus:border-[var(--accent)] focus:outline-none rounded-sm placeholder-gray-600"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
               <input 
                type="text" 
                value={state.volume} 
                onChange={(e) => updateState({ volume: e.target.value })} 
                placeholder="VOL.01"
                className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-main)] px-4 py-3 text-sm focus:border-[var(--accent)] focus:outline-none rounded-sm placeholder-gray-600 font-mono"
              />
               <input 
                type="text" 
                value={state.tag} 
                onChange={(e) => updateState({ tag: e.target.value })} 
                placeholder="Tag"
                className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-main)] px-4 py-3 text-sm focus:border-[var(--accent)] focus:outline-none rounded-sm placeholder-gray-600"
              />
            </div>
            <textarea 
              value={state.content} 
              onChange={(e) => updateState({ content: e.target.value })} 
              rows="12" 
              placeholder="Start typing..."
              className="w-full bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-main)] px-4 py-3 text-sm leading-relaxed focus:border-[var(--accent)] focus:outline-none rounded-sm placeholder-gray-600 resize-none"
            />
          </div>
        </section>
      </div>
    </div>
  )
}
