import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="text-center space-y-6">
      <h1 className="text-3xl sm:text-4xl font-bold">Крестики-Нолики Online</h1>
      <p className="text-lg max-w-md mx-auto opacity-80">
        Классическая игра на двоих с историей партий
      </p>
      <Link
        to="/game"
        className="inline-block px-8 py-3 rounded-full bg-rose text-white font-semibold hover:bg-sage hover:-translate-y-0.5 transition-all"
      >
        Начать игру
      </Link>
    </div>
  )
}