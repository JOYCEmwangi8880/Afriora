'use client'

import { useState, useRef, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { X, MessageCircle, Send, Loader2, Trash2, Edit2, Check } from 'lucide-react'

interface ChatMessage {
  id: string
  type: 'user' | 'bot'
  text: string
  timestamp: Date
}

const QUICK_REPLIES = [
  'What properties do you have?',
  'Tell me about neighborhoods',
  'How does referral work?',
  'Schedule a consultation',
  'Get home valuation',
]

const BOT_RESPONSES: Record<string, string> = {
  default:
    'Thanks for reaching out! 👋 Our team will get back to you shortly. How can we help you today?',
  properties: 'We have properties in Karen, Westlands, Kilimani, and more! What type of property are you looking for?',
  neighborhoods:
    'We specialize in 8 key neighborhoods across Kenya. Would you like to know more about a specific area?',
  referral:
    'Our referral program lets you earn KES 5,000 per successful referral. Interested? Visit /referral to learn more!',
  consultation:
    'Great! We\'d love to chat. What\'s the best way to reach you? Email or phone?',
  valuation:
    'Get your home valued instantly! Visit our Home Valuation page or we can help you right here. Tell us your location.',
}

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'bot',
      text: "Hi there! 👋 Welcome to Afriora Homes. How can we help you today?",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingText, setEditingText] = useState('')
  const [hoveredMessageId, setHoveredMessageId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleDeleteMessage = (id: string) => {
    if (confirm('Are you sure you want to delete this message?')) {
      setMessages((prev) => prev.filter((msg) => msg.id !== id))
    }
  }

  const handleEditMessage = (id: string, text: string) => {
    setEditingId(id)
    setEditingText(text)
  }

  const handleSaveEdit = (id: string) => {
    if (!editingText.trim()) return
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, text: editingText } : msg))
    )
    setEditingId(null)
    setEditingText('')
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditingText('')
  }

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      text: text,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate bot response delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Determine bot response
    let botResponse = BOT_RESPONSES.default

    const lowerText = text.toLowerCase()
    if (lowerText.includes('property') || lowerText.includes('listing')) {
      botResponse = BOT_RESPONSES.properties
    } else if (lowerText.includes('neighborhood')) {
      botResponse = BOT_RESPONSES.neighborhoods
    } else if (lowerText.includes('referral')) {
      botResponse = BOT_RESPONSES.referral
    } else if (lowerText.includes('consultation') || lowerText.includes('appointment')) {
      botResponse = BOT_RESPONSES.consultation
    } else if (lowerText.includes('valuation') || lowerText.includes('value')) {
      botResponse = BOT_RESPONSES.valuation
    }

    const botMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      type: 'bot',
      text: botResponse,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, botMessage])
    setIsLoading(false)
  }

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply)
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-primary hover:bg-primary/90 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 active:scale-95"
        aria-label="Open chat"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 h-screen md:h-[600px] max-w-full md:max-w-none">
      <Card className="h-full flex flex-col shadow-2xl border-0 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white p-4 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">Afriora Homes</h3>
            <p className="text-sm text-white/80">We're here to help! 💬</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-white/20 rounded-lg transition"
            aria-label="Close chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} group`}
              onMouseEnter={() => setHoveredMessageId(message.id)}
              onMouseLeave={() => setHoveredMessageId(null)}
            >
              <div className="flex gap-2 items-end">
                {/* Message Bubble */}
                {editingId === message.id ? (
                  <div className="flex gap-2">
                    <Input
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      className="max-w-xs lg:max-w-sm border-primary/50"
                      autoFocus
                    />
                    <Button
                      onClick={() => handleSaveEdit(message.id)}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white px-2"
                    >
                      <Check className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={handleCancelEdit}
                      size="sm"
                      variant="outline"
                      className="px-2"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <div
                    className={`max-w-xs lg:max-w-sm px-4 py-2 rounded-lg ${
                      message.type === 'user'
                        ? 'bg-primary text-white rounded-br-none'
                        : 'bg-white text-foreground border border-gray-200 rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm break-words">{message.text}</p>
                    <p className={`text-xs mt-1 ${message.type === 'user' ? 'text-white/70' : 'text-gray-500'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                )}

                {/* Action Buttons (only for user messages) */}
                {message.type === 'user' && editingId !== message.id && (
                  <div className={`flex gap-1 ${hoveredMessageId === message.id ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
                    <button
                      onClick={() => handleEditMessage(message.id, message.text)}
                      className="p-1.5 hover:bg-blue-100 rounded-lg transition text-blue-600"
                      title="Edit message"
                      aria-label="Edit message"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteMessage(message.id)}
                      className="p-1.5 hover:bg-red-100 rounded-lg transition text-red-600"
                      title="Delete message"
                      aria-label="Delete message"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white text-foreground border border-gray-200 px-4 py-2 rounded-lg rounded-bl-none">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies (show when first opened) */}
        {messages.length === 1 && !isLoading && (
          <div className="px-4 py-3 border-t border-gray-200 bg-white">
            <p className="text-xs text-gray-600 mb-2 font-semibold">Quick replies:</p>
            <div className="space-y-2 flex flex-col">
              {QUICK_REPLIES.slice(0, 3).map((reply, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickReply(reply)}
                  className="text-left text-sm px-3 py-2 rounded-lg bg-gray-100 hover:bg-primary/10 text-foreground hover:text-primary transition"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="border-t border-gray-200 p-4 bg-white">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSendMessage(inputValue)
                }
              }}
              placeholder="Type your message..."
              className="flex-1 border-gray-300"
              disabled={isLoading}
            />
            <Button
              onClick={() => handleSendMessage(inputValue)}
              disabled={isLoading || !inputValue.trim()}
              className="bg-primary hover:bg-primary/90 text-white px-3"
              size="icon"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            ⏱️ Response times may vary. We'll get back to you ASAP!
          </p>
        </div>
      </Card>
    </div>
  )
}
