import { Route, Routes } from 'react-router-dom'
import Hub from './pages/Hub'
import ResortStorefront from './pages/ResortStorefront'
import AtelierStorefront from './pages/AtelierStorefront'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Hub />} />
      <Route path="/resort" element={<ResortStorefront />} />
      <Route path="/atelier" element={<AtelierStorefront />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
