import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchPublicNote } from '../utils/firebaseSync'
import SyntaxHighlighter from '../components/SyntaxHighlighter'

export default function SharedNoteView() {
  const { id } = useParams()
  const [note, setNote] = useState(null)

  useEffect(() => {
    (async () => {
      const n = await fetchPublicNote(id)
      setNote(n)
    })()
  }, [id])

  if (!note) return <div className="p-6">Note not found or still publishing.</div>

  return (
    <article className="p-6 bg-white rounded-lg shadow max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-3">{note.title}</h1>
      <div className="prose mb-4" dangerouslySetInnerHTML={{ __html: note.html || note.content }} />
      {note.code && <SyntaxHighlighter language={note.codeLang} code={note.code} />}
      <div className="mt-4 text-sm text-slate-500">Published on {new Date(note.lastUpdated).toLocaleString()}</div>
    </article>
  )
}
