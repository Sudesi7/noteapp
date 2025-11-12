import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import SharedNoteView from './pages/SharedNoteView'

export default function App() {
  return (
    <div className="min-h-screen p-6">
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-300 to-brand-500 flex items-center justify-center text-white font-bold shadow">SN</div>
          <h1 className="text-3xl font-bold text-brand-700">Smart Notes</h1>
        </div>
        <nav>
          <Link to="/" className="px-3 py-1 rounded hover:bg-brand-100">Home</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/note/:id" element={<SharedNoteView />} />
        </Routes>
      </main>

      <footer className="mt-8 text-center text-sm text-slate-500">Built with ♥ — Detz Global PVT LTD Intern Task</footer>
    </div>
  )
}
