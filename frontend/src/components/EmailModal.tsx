/**
 * Email Modal Component.
 * 
 * Prompts user for their email before allowing chart editing.
 */

import { useState } from 'react'

interface EmailModalProps {
  onClose: () => void
  onSubmit: (email: string) => void
}

const EmailModal = ({ onClose, onSubmit }: EmailModalProps) => {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address')
      return
    }

    onSubmit(email)
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-10 w-full max-w-md shadow-2xl border-2 border-white/30 transform transition-all hover:scale-105 relative overflow-hidden">
        <div className="relative z-10">
          <div className="text-center mb-6">
            <div className="text-5xl mb-4">📧</div>
            <h3 className="text-3xl font-bold mb-3 text-white drop-shadow-lg">Enter Your Email</h3>
            <p className="text-white/90 mb-8 text-base font-medium">
              Please provide your email to save your custom chart values.
            </p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError('')
              }}
              placeholder="your.email@example.com"
              className="w-full px-5 py-4 bg-white/20 border-2 border-white/30 text-white rounded-xl mb-4 focus:outline-none focus:ring-4 focus:ring-indigo-400/50 focus:border-indigo-400 transition-all text-base placeholder-white/60 font-medium backdrop-blur-sm"
              required
            />
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-400/50 rounded-lg">
                <p className="text-red-200 text-sm font-semibold">{error}</p>
              </div>
            )}
            
            <div className="flex gap-4 mt-8">
              <button
                type="submit"
                className="flex-1 px-6 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:scale-95"
              >
                ✨ Continue
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-4 bg-white/20 border-2 border-white/30 text-white rounded-xl hover:bg-white/30 transition-all font-bold shadow-lg backdrop-blur-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EmailModal

