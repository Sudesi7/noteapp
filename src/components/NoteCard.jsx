import React from 'react'
import { Link } from 'react-router-dom'

export default function NoteCard({ note, onEdit, onDelete, onPublish }) {
  return (
    <div className="bg-white p-4 rounded shadow flex justify-between items-start">
      <div>
        <h4 className="font-semibold">{note.title}</h4>
        <p className="text-sm text-slate-600 truncate-2">{note.content}</p>
        <div className="mt-2 flex gap-2">
          <button onClick={onEdit} className="text-sm px-2 py-1 border rounded">Edit</button>
          <button onClick={onDelete} className="text-sm px-2 py-1 border rounded">Delete</button>
          <Link to={`/note/${note.id}`} className="text-sm px-2 py-1 border rounded">View</Link>
          <button onClick={onPublish} className="text-sm px-2 py-1 border rounded">Share</button>
        </div>
      </div>
      <time className="text-xs text-slate-400">{note.lastUpdated ? new Date(note.lastUpdated).toLocaleString() : ''}</time>
    </div>
  )
}
