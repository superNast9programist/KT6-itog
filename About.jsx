export default function About() {
    const stack = [
      ['React + Vite', 'сборка и компоненты'],
      [' React Router', '4 страницы приложения'],
      [' Tailwind CSS', 'адаптивный дизайн'],
      [' Theme Context', 'светлая/тёмная тема'],
      [' axios', 'запросы к API истории'],
      [' Docker', 'бэкенд на Express + MongoDB'],
    ]
  
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">О проекте</h2>
        <p className="opacity-80">Учебный проект для портфолио: крестики-нолики</p>
        <ul className="grid sm:grid-cols-2 gap-3">
          {stack.map(([tech, desc]) => (
            <li key={tech} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm">
              <b>{tech}</b>
              <p className="text-sm opacity-70">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    )
  }