import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Publications from './pages/Publications'
import Patents from './pages/Patents'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark-900 noise">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/patents" element={<Patents />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
