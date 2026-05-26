import { useMemo, useState } from 'react'
import { askGemini } from '../services/geminiService'
import { summarizeForAI } from '../utils/dataTransforms'
import type { ChatMessage, PropertyRecord } from '../types/property'

const createId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`

export const useAIChat = (records: PropertyRecord[]) => {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)

  const summary = useMemo(() => summarizeForAI(records), [records])

  const sendMessage = async (question: string) => {
    if (!question.trim()) return
    const userMessage: ChatMessage = {
      id: createId(),
      role: 'user',
      content: question,
      createdAt: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, userMessage])
    setLoading(true)
    try {
      const answer = await askGemini(summary, question)
      const assistantMessage: ChatMessage = {
        id: createId(),
        role: 'assistant',
        content: answer,
        createdAt: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      const content =
        error instanceof Error
          ? error.message
          : 'Unable to fetch AI response right now. Please try again.'
      const errorMessage: ChatMessage = {
        id: createId(),
        role: 'assistant',
        content,
        createdAt: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => setMessages([])

  return { messages, loading, sendMessage, clearChat }
}
