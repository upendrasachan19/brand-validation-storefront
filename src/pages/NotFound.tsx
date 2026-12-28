import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-100 px-6 text-center font-sans text-stone-800">
      <h1 className="font-serif text-4xl">Page not found</h1>
      <div className="mt-6 flex gap-4 text-sm underline">
        <Link to="/resort">Resort line</Link>
        <Link to="/atelier">Atelier line</Link>
      </div>
    </div>
  )
}
