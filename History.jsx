import { useEffect, useState } from 'react'
import { getHistory } from '../api/gameApi'

export default function History() {
  const [serverGames, setServerGames] = useState([])
  const [offline, setOffline] = useState(false)
  const localGames = JSON.parse(localStorage.getItem('games') || '[]')

  useEffect(() => {
    getHistory()
      .then((res) => setServerGames(res.data))
      .catch(() => setOffline(true))
  }, [])

  const all = [...localGames, ...serverGames]

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">История игр</h2>

      {offline && (
        <p className="text-sm text-rose bg-rose/10 border border-rose/30 rounded-lg p-3">
          Показываю локальную историю.
        </p>
      )}

      {all.length === 0 ? (
        <p className="opacity-70">Пока нет сыгранных партий. <a href="/game" className="underline">Сыграть!</a></p>
      ) : (
        all.map((g, i) => (
          <div
            key={i}
            className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-xl border-l-4 border-sage shadow-sm"
          >
            <span>
              Победитель: <b className={g.winner === 'X' ? 'text-rose' : 'text-sage'}>{g.winner.toUpperCase()}</b>
            </span>
            <span className="text-sm opacity-70">
              {new Date(g.createdAt || g.date).toLocaleString('ru-RU')}
            </span>
          </div>
        ))
      )}
    </div>
  )
}