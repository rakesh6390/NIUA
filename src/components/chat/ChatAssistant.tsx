import { useState } from 'react'
import { FiMessageCircle, FiSend, FiTrash2 } from 'react-icons/fi'
import type { PropertyRecord } from '../../types/property'
import { useAIChat } from '../../hooks/useAIChat'

export const ChatAssistant = ({ records }: { records: PropertyRecord[] }) => {
  const [input, setInput] = useState('')
  const { messages, loading, sendMessage, clearChat } = useAIChat(records)

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const prompt = input.trim()
    if (!prompt || loading) return
    setInput('')
    await sendMessage(prompt)
  }

  return (
    <div className="flex h-full min-h-[420px] flex-col rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <FiMessageCircle className="text-blue-600" />
          <h3 className="text-sm font-semibold">AI Assistant</h3>
        </div>
        <button
          type="button"
          onClick={clearChat}
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
        >
          <FiTrash2 /> Clear
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500 dark:bg-slate-950 dark:text-slate-400">
            Ask questions like:
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>Which city has the highest collection?</li>
              <li>How many rejected properties in Mumbai?</li>
              <li>Which city has the most pending properties?</li>
            </ul>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`max-w-[92%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                message.role === 'user'
                  ? 'ml-auto bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {message.content}
            </div>
          ))
        )}
        {loading && (
          <p className="text-xs text-slate-500 dark:text-slate-400">Gemini is thinking...</p>
        )}
      </div>

      <form
        onSubmit={onSubmit}
        className="flex gap-2 border-t border-slate-200 p-3 dark:border-slate-800"
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about property tax data..."
          className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
        >
          <FiSend />
          Send
        </button>
      </form>
    </div>
  )
}
