import { useEffect } from 'react'
import { TitleBar } from './components/TitleBar'
import { NoticePanel } from './components/NoticePanel'
import { Showcase } from './components/Showcase'
import { BottomBar } from './components/BottomBar'
import { launcherState } from './state/launcherState'

export default function App(): JSX.Element {
  useEffect(() => {
    launcherState.start()
    return () => launcherState.stop()
  }, [])
  return (
    <div className="steel relative h-[600px] w-[1000px] overflow-hidden border border-bronze-dark font-body">
      <Showcase />
      <NoticePanel />
      <BottomBar />
      <TitleBar />
    </div>
  )
}
