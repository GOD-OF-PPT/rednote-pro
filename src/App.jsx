import { useState } from 'react'
import ControlPanel from './components/ControlPanel'
import PreviewArea from './components/PreviewArea'

const STYLES = {
  shockwave: { bg: '#667eea', text: '#ffffff' },
  diffused: { bg: '#f093fb', text: '#ffffff' },
  sticker: { bg: '#fef3c7', text: '#92400e' },
  handdrawn: { bg: '#fce7f3', text: '#831843' },
  cinematic: { bg: '#203a43', text: '#ffffff' },
  techblue: { bg: '#1e3a8a', text: '#ffffff' },
  minimalist: { bg: '#ffffff', text: '#000000' },
  memo: { bg: '#fef9e7', text: '#4a5568' },
  geek: { bg: '#000000', text: '#00ff00' }
}

export default function App() {
  const [state, setState] = useState({
    style: 'shockwave', // Changed default to match screenshot better
    coverSize: 60,
    contentSize: 24,
    bgColor: '#ccff00', // Acid Lime default for Shockwave
    textColor: '#000000',
    fontFamily: 'Noto Sans SC',
    maskOpacity: 0.2,
    textAlign: 'justify',
    lineHeight: 1.6,
    letterSpacing: 0,
    coverImage: null,
    title: '李笑来\n最重要的任务永远只有一个',
    volume: 'VOL.01 | 2025',
    tag: '超级全！快收藏！',
    content: '第82天 | 李笑来：最重要的任务永远只有一个\n\n《把时间当朋友》\n\n判断一件事情是否真的重要，标准只有一个：是否对目标（无论是长期还是短期）的实现有益。\n\n我这个人，多少是有点选择恐惧症的，所以这种具有明确指向的建议，我会很有获得感。\n\n在生活中，我会遇到很多自己想做或想要的东西，乱花渐欲迷人眼不知道怎么开始？\n\n时间长了，就会乱了心智，起初我认为自己贪心了，后来又不太确定，一半一半吧。\n\n也就是在突然某一天，我对所做的事，所想达到的目标有了清晰的定位。\n\n同时心里对于想做事情有了比较明确判断，从而缓解了我很多内耗和纠结。\n\n这一切其实都是得益于目标变得清晰了。\n\n信息爆炸的时代，我们被各种各样的信息所挟持，真真假假已经难以分辨出来。'
  })

  const updateState = (updates) => setState(prev => ({ ...prev, ...updates }))

  const setStyle = (style) => {
    const s = STYLES[style]
    updateState({
      style,
      bgColor: s.bg,
      textColor: s.text
    })
  }

  return (
    <div className="flex h-screen bg-[var(--bg-app)] text-[var(--text-main)] overflow-hidden">
      <ControlPanel state={state} updateState={updateState} setStyle={setStyle} styles={STYLES} />
      <PreviewArea state={state} />
    </div>
  )
}
