import { observer } from 'mobx-react-lite'
import TitleBar from './components/TitleBar'
import CategoryTabs from './components/CategoryTabs'
import PluginList from './components/PluginList'
import { useCheckUpdate } from 'share/renderer/lib/hooks'
import { overlay } from './lib/overlay'
import Style from './App.module.scss'

/** elementtiming is not in the react types yet */
const elementTiming = { elementtiming: 'tinker-still' } as any

export default observer(function App() {
  useCheckUpdate('https://tinker.liriliri.io')

  const still = overlay.still

  return (
    <>
      <TitleBar />
      <PluginList />
      <CategoryTabs />
      {still && (
        <div
          className={Style.still}
          style={{ left: still.bounds.x, top: still.bounds.y }}
        >
          {still.dataUrl && (
            <img
              key={still.dataUrl}
              className={Style.stillImage}
              src={still.dataUrl}
              alt=""
              {...elementTiming}
              draggable={false}
            />
          )}
        </div>
      )}
    </>
  )
})
