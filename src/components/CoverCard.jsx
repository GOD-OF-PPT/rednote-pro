export default function CoverCard({ state }) {
  const isShockwave = state.style === 'shockwave'
  const isGeek = state.style === 'geek'

  // Helper to split title into blocks for the shockwave effect
  const titleBlocks = state.title.split('\n')

  return (
    <div 
      className="card-container shadow-2xl overflow-hidden mx-auto relative flex flex-col"
      style={{ 
        backgroundColor: state.bgColor, 
        color: state.textColor,
        fontFamily: state.fontFamily
      }}
    >
      {/* Background Image & Mask */}
      {state.coverImage && (
        <>
          <img src={state.coverImage} className="absolute inset-0 w-full h-full object-cover z-0" alt="" />
          <div 
            className="absolute inset-0 z-0 transition-opacity"
            style={{ backgroundColor: state.bgColor, opacity: state.maskOpacity }}
          ></div>
        </>
      )}

      {/* --- SHOCKWAVE LAYOUT --- */}
      {isShockwave && (
        <div className="relative z-10 h-full flex flex-col p-12">
          {/* Header */}
          <div className="flex justify-between items-center border-b-4 border-black pb-4 mb-12">
            <span className="text-4xl font-black uppercase tracking-tighter">NEWS</span>
            <span className="text-xl font-mono font-bold">{state.volume}</span>
          </div>

          {/* Dynamic Title Blocks */}
          <div className="flex-1 flex flex-col justify-center gap-6">
            {titleBlocks.map((line, i) => (
              <div key={i} className="transform -rotate-2 origin-left">
                <span 
                  className="inline-block bg-black text-white px-8 py-4 leading-none shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)]"
                  style={{ fontSize: `${state.coverSize}px` }}
                >
                  {line}
                </span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="flex justify-between items-end mt-12">
             <div className="bg-black text-white rounded-full px-8 py-3 text-xl font-bold">
               {state.tag}
             </div>
             <div className="text-xs font-mono opacity-60">
               RedNote x 阿星AI工作室
             </div>
          </div>
        </div>
      )}

      {/* --- DEFAULT / CENTERED LAYOUT --- */}
      {!isShockwave && (
        <div className="relative z-10 h-full flex flex-col justify-between p-16">
          <div>
            <div className="text-lg font-mono opacity-80 mb-8 border-b border-current pb-2 inline-block">
              {state.volume}
            </div>
            <h1 
              className={`font-bold leading-tight mb-8 ${isGeek ? 'font-mono' : ''}`} 
              style={{ fontSize: `${state.coverSize}px`, whiteSpace: 'pre-wrap' }}
            >
              {state.title}
            </h1>
            <div className="text-2xl opacity-90 font-medium border-l-4 border-current pl-4">
              {state.tag}
            </div>
          </div>
          <div className="flex justify-between items-end opacity-60">
            <span className="font-bold tracking-widest text-sm">REDNOTE PRO</span>
            <span className="text-xs">DESIGNED BY AI</span>
          </div>
        </div>
      )}
    </div>
  )
}
