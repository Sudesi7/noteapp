import React, { useState, useEffect } from 'react'

export default function NoteEditor({ note, onSave, onCancel, onPublish }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [code, setCode] = useState('')
  const [codeLang, setCodeLang] = useState('javascript')

  useEffect(() => {
    if (note) {
      setTitle(note.title || '')
      setContent(note.content || '')
      setCode(note.code || '')
      setCodeLang(note.codeLang || 'javascript')
    } else {
      setTitle('')
      setContent('')
      setCode('')
      setCodeLang('javascript')
    }
  }, [note])

  function handleSubmit(e) {
    e.preventDefault()
    const payload = {
      id: note?.id,
      title: title.trim() || 'Untitled',
      content,
      code,
      codeLang
    }
    onSave(payload)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow">
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="w-full mb-2 p-2 border rounded" />
      <textarea value={content} onChange={e=>setContent(e.target.value)} placeholder="Write notes..." className="w-full mb-2 p-2 border rounded h-32" />
      <div className="mb-2 flex items-center gap-2">
        <label className="text-sm">Code (optional)</label>
        <select value={codeLang} onChange={e=>setCodeLang(e.target.value)} className="ml-2 p-1 border rounded">
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="csharp">C#</option>
        </select>
      </div>
      <textarea value={code} onChange={e=>setCode(e.target.value)} placeholder="Paste code here" className="w-full mb-2 p-2 border rounded h-24 font-mono" />
      <div className="flex gap-2">
        <button className="px-4 py-2 bg-brand-500 text-white rounded shadow hover:brightness-95 transition">Save</button>
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded border">Cancel</button>
        <button type="button" onClick={() => onPublish && onPublish()} className="ml-auto px-3 py-1 text-sm bg-yellow-400 rounded">Publish</button>
      </div>
    </form>
  )
}
