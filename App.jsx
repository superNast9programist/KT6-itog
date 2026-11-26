import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Game from './pages/Game'
import History from './pages/History'
import About from './pages/About'

export default function App() {
  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900 text-cocoa dark:text-gray-100 transition-colors">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-6 md:py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game" element={<Game />} />
          <Route path="/history" element={<History />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  )
}


