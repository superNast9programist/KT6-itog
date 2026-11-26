import { useState } from 'react'
import { saveGame } from '../api/gameApi'
import { useTheme } from '../context/ThemeContext'

const WINS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]

function checkWinner(board) {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a]
  }
  return board.every(Boolean) ? 'draw' : null
}

export default function Game() {
  const { dark } = useTheme()
  const [board, setBoard] = useState(Array(9).fill(null))
  const [turn, setTurn] = useState('X')
  const [winner, setWinner] = useState(null)

  function handleClick(i) {
    if (board[i] || winner) return
    const next = [...board]
    next[i] = turn
    setBoard(next)

    const result = checkWinner(next)
    if (result) {
      setWinner(result)
      const record = { winner: result, board: next, date: new Date().toISOString() }
      const games = JSON.parse(localStorage.getItem('games') || '[]')
      localStorage.setItem('games', JSON.stringify([record, ...games]))
      saveGame(record).catch(() => {})
    } else {
      setTurn(turn === 'X' ? 'O' : 'X')
    }
  }

  function reset() {
    setBoard(Array(9).fill(null))
    setTurn('X')
    setWinner(null)
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-2xl font-bold">
        {winner
          ? winner === 'draw' ? 'Ничья!' : `Победил ${winner}`
          : `Ходит: ${turn}`}
      </h2>

      <div className="grid grid-cols-3 gap-2 p-2 rounded-2xl shadow-lg" style={{ backgroundColor: '#9DA376' }}>
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-lg text-4xl sm:text-5xl font-bold flex items-center justify-center transition-transform active:scale-95 hover:opacity-80 cursor-pointer"
            style={{
              backgroundColor: dark ? '#374151' : '#F0D4D8',
              color: cell === 'X' 
                ? (dark ? '#D68C9A' : '#C98A96') 
                : cell === 'O' 
                  ? (dark ? '#86EFAC' : '#7A8055') 
                  : 'transparent'
            }}
          >
            {cell}
          </button>
        ))}
      </div>

      <button
        onClick={reset}
        className="px-6 py-2 rounded-full text-white font-semibold transition-colors"
        style={{ backgroundColor: '#D68C9A' }}
        onMouseOver={(e) => e.target.style.backgroundColor = '#9DA376'}
        onMouseOut={(e) => e.target.style.backgroundColor = '#D68C9A'}
      >
        Сыграть еще
      </button>
    </div>
  )
}