import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

function ThemeToggle() {
  const { dark, toggle } = useTheme()
  return (
    <button
      onClick={toggle}
      className="px-3 py-2 rounded-full bg-rose text-white hover:bg-sage transition-colors text-sm"
      title="Сменить тему"
    >
      {dark ? 'Светлая' : 'Тёмная'}
    </button>
  )
}

const linkClass = ({ isActive }) =>
  `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
    isActive
      ? 'bg-sage text-white'
      : 'text-cocoa dark:text-gray-200 hover:bg-rose/30'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-cream/90 dark:bg-gray-900/90 backdrop-blur border-b border-sage/30">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
        <span className="font-bold text-cocoa dark:text-gray-100 text-base">
          Крестики нолики
        </span>

        <div className="hidden md:flex items-center gap-1">
          <NavLink to="/" className={linkClass}>Главная</NavLink>
          <NavLink to="/game" className={linkClass}>Игра</NavLink>
          <NavLink to="/history" className={linkClass}>История</NavLink>
          <NavLink to="/about" className={linkClass}>О проекте</NavLink>
          <ThemeToggle />
        </div>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-rose/30 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Меню"
          aria-expanded={open}
        >
          <svg
            className="w-6 h-6 text-cocoa dark:text-gray-100"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-sage/30 bg-cream dark:bg-gray-900 px-4 py-3 flex flex-col gap-1">
          <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
            Главная
          </NavLink>
          <NavLink to="/game" className={linkClass} onClick={() => setOpen(false)}>
            Игра
          </NavLink>
          <NavLink to="/history" className={linkClass} onClick={() => setOpen(false)}>
            История
          </NavLink>
          <NavLink to="/about" className={linkClass} onClick={() => setOpen(false)}>
            О проекте
          </NavLink>
          <div className="pt-2">
            <ThemeToggle />
          </div>
        </div>
      )}
    </nav>
  )
}











// import { NavLink } from 'react-router-dom'
// import { useTheme } from '../context/ThemeContext'

// function ThemeToggle() {
//   const { dark, toggle } = useTheme()
//   return (
//     <button
//       onClick={toggle}
//       className="px-3 py-2 rounded-full bg-rose text-white hover:bg-sage transition-colors"
//       title="Сменить тему"
//     >
//       {dark ? 'Светлая' : 'Тёмная'}
//     </button>
//   )
// }

// const linkClass = ({ isActive }) =>
//   `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
//     isActive
//       ? 'bg-sage text-white'
//       : 'text-cocoa dark:text-gray-200 hover:bg-rose/30'
//   }`

// export default function Navbar() {
//   return (
//     <nav className="sticky top-0 z-10 bg-cream/90 dark:bg-gray-900/90 backdrop-blur border-b border-sage/30">
//       <div className="max-w-3xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
//         <span className="font-bold text-cocoa dark:text-gray-100">Крестики нолики</span>
//         <div className="flex items-center gap-1">
//           <NavLink to="/" className={linkClass}>Главная</NavLink>
//           <NavLink to="/game" className={linkClass}>Игра</NavLink>
//           <NavLink to="/history" className={linkClass}>История</NavLink>
//           <NavLink to="/about" className={linkClass}>О проекте</NavLink>
//           <ThemeToggle />
//         </div>
//       </div>
//     </nav>
//   )
// }
