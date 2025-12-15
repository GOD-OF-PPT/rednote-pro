export default function ContentCard({ state, content, pageNum, totalPages }) {
  const isShockwave = state.style === 'shockwave'
  const pageNumStr = pageNum.toString().padStart(2, '0')

  return (
    <div 
      className="card-container shadow-2xl overflow-hidden mx-auto relative flex flex-col"
      style={{ 
        backgroundColor: state.bgColor, 
        color: state.textColor,
        fontFamily: state.fontFamily
      }}
    >
      <div className="flex-1 flex flex-col p-12 h-full relative z-10">
        {/* Header */}
        <div className={`flex justify-between items-start mb-12 ${isShockwave ? 'border-b-2 border-black/10 pb-4' : ''}`}>
          <div className="text-6xl font-black opacity-20 font-mono leading-none">
            {pageNumStr}
          </div>
          <div className="text-sm font-bold font-mono opacity-60 mt-2">
            {state.volume}
          </div>
        </div>

        {/* Content Body */}
        <div 
          className="flex-1 overflow-hidden font-medium" 
          style={{ 
            fontSize: `${state.contentSize}px`, 
            lineHeight: state.lineHeight,
            textAlign: state.textAlign,
            letterSpacing: `${state.letterSpacing}px`,
            whiteSpace: 'pre-wrap' 
          }}
        >
          {content.split('\n\n').map((p, i) => (
            <p key={i} className="mb-8">
              {/* Simple highlight logic: if a line starts with 《, bold it */}
              {p.startsWith('《') ? <span className="font-black text-[1.2em] block mb-4">{p}</span> : p}
            </p>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-between text-xs opacity-40 mt-12 pt-8 border-t border-black/5 font-mono">
          <span>{state.tag}</span>
          <span>RedNote x 阿星AI工作室</span>
        </div>
      </div>
    </div>
  )
}
