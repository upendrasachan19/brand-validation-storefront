import { Route, Routes } from 'react-router-dom'
import Hub from './pages/Hub'
import Storefront from './pages/Storefront'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Hub />} />
      <Route path="/resort" element={<Storefront line="resort" />} />
      <Route path="/atelier" element={<Storefront line="atelier" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
