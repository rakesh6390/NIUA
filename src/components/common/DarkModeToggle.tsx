import { useEffect, useState } from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'

export const DarkModeToggle = () => {
  const [dark, setDark] = useState(
    () => localStorage.getItem('upyog-dark-mode') === 'true',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const toggle = () => {
    const next = !dark
    setDark(next)
    localStorage.setItem('upyog-dark-mode', String(next))
    document.documentElement.classList.toggle('dark', next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
    >
      {dark ? <FiSun /> : <FiMoon />}
      {dark ? 'Light' : 'Dark'}
    </button>
  )
}
