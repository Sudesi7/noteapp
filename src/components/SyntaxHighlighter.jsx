import React from 'react'
import { Prism as Highlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

export default function SyntaxHighlighter({ code, language = 'javascript' }) {
  if (!code) return null
  return (
    <div className="mt-4 rounded overflow-hidden">
      <Highlighter language={language} style={oneDark} showLineNumbers>
        {code}
      </Highlighter>
    </div>
  )
}
