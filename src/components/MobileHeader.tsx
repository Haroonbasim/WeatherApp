import type { Dispatch, SetStateAction } from "react"
import Hamburger from "/src/assets/hamburger.svg?react"
import LightDarkToggle from "./LightDarkToggle"

type Props = {
  setIsSidePanelOpen: Dispatch<SetStateAction<boolean>>
}

export default function MobileHeader({ setIsSidePanelOpen }: Props) {
  return (
    <div className="w-full h-16 p-4 bg-background sticky top-0 xs:hidden flex gap-8 justify-end z-1001">
      <LightDarkToggle />
      <button aria-label="Open air pollution panel" aria-controls="air-pollution" onClick={() => setIsSidePanelOpen(true)}>
        <Hamburger className="dark:invert size-6" />
      </button>
    </div>
  )
}
