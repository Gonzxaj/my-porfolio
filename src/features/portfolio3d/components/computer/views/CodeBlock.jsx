import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { copyText } from '../../../utils/clipboard.js'

export default function CodeBlock({ label, code }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    if (!(await copyText(code))) return
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="rounded-lg border border-white/5 overflow-hidden mt-2">
      <div className="flex items-center justify-between px-3 py-1.5 bg-white/5 text-xs text-gray-400">
        <span>{label}</span>
        <button onClick={copy} className="flex items-center gap-1 hover:text-white transition-colors">
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </div>
      <pre className="p-3 text-xs leading-relaxed text-gray-300 overflow-x-auto bg-black/30">
        <code>{code}</code>
      </pre>
    </div>
  )
}
