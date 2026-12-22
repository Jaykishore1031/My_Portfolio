import { useState, useCallback, useEffect } from 'react'
import { Trash2, RefreshCw, LogOut, Mail, User, MessageSquare, Calendar, Shield } from 'lucide-react'

const API_BASE = import.meta.env.VITE_API_URL?.replace('/api/contact', '') || 'https://my-portfolio-30jp.onrender.com'

interface Message {
  _id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: string
}

// ── Login screen ──────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: (token: string) => void }) {
  const [token, setToken] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!token.trim()) return
    setLoading(true)
    setError('')

    try {
      const res = await fetch(`${API_BASE}/api/admin/messages`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.ok) {
        onLogin(token)
      } else {
        setError('Invalid token. Check the ADMIN_TOKEN you set in Render.')
      }
    } catch {
      setError('Could not reach the server. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center">
            <Shield size={18} className="text-accent-light" />
          </div>
          <h1 className="text-white text-xl font-bold">Admin Dashboard</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-navy-800 border border-slate-700/40 p-6 flex flex-col gap-4"
        >
          <div>
            <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider">
              Admin Token
            </label>
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Enter your admin token"
              className="input-field"
              required
              autoFocus
            />
            <p className="text-slate-500 text-xs mt-2">
              Set via <code className="text-accent-light">ADMIN_TOKEN</code> in your Render env vars.
            </p>
          </div>

          {error && (
            <p className="text-rose-400 text-sm bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !token.trim()}
            className="btn-primary justify-center py-3 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Verifying…</>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <p className="text-center mt-4">
          <a href="/My_Portfolio/" className="text-slate-500 text-sm hover:text-accent-light transition-colors">
            ← Back to portfolio
          </a>
        </p>
      </div>
    </div>
  )
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
function Dashboard({ token, onLogout }: { token: string; onLogout: () => void }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)

  const fetchMessages = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${API_BASE}/api/admin/messages`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (data.success) {
        setMessages(data.messages)
        setLoaded(true)
      } else {
        setError(data.message || 'Failed to load messages.')
      }
    } catch {
      setError('Could not reach the server.')
    } finally {
      setLoading(false)
    }
  }, [token])

  // Auto-load on mount
  useEffect(() => { fetchMessages() }, [fetchMessages])

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message? This cannot be undone.')) return
    setDeletingId(id)
    try {
      await fetch(`${API_BASE}/api/admin/messages/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      setMessages((prev) => prev.filter((m) => m._id !== id))
      if (expanded === id) setExpanded(null)
    } catch {
      alert('Delete failed. Please try again.')
    } finally {
      setDeletingId(null)
    }
  }

  const fmt = (iso: string) =>
    new Date(iso).toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })

  return (
    <div className="min-h-screen bg-navy-950">
      {/* Header */}
      <div className="border-b border-slate-700/40 bg-navy-800/60 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/20 border border-accent/30 flex items-center justify-center">
              <Shield size={14} className="text-accent-light" />
            </div>
            <div>
              <h1 className="text-white font-bold text-sm sm:text-base">Contact Messages</h1>
              {loaded && (
                <p className="text-slate-500 text-xs">{messages.length} message{messages.length !== 1 ? 's' : ''}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={fetchMessages}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700/50 text-slate-400 hover:text-white hover:border-slate-600 text-xs transition-all disabled:opacity-50"
            >
              <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
              Refresh
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700/50 text-slate-400 hover:text-rose-400 hover:border-rose-500/40 text-xs transition-all"
            >
              <LogOut size={12} />
              Sign out
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {error && (
          <div className="text-rose-400 text-sm bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3 mb-4">
            {error}
          </div>
        )}

        {loading && !loaded && (
          <div className="flex items-center justify-center py-20 text-slate-500 gap-3">
            <span className="w-5 h-5 border-2 border-slate-600 border-t-accent rounded-full animate-spin" />
            Loading messages…
          </div>
        )}

        {loaded && messages.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            <MessageSquare size={32} className="mx-auto mb-3 opacity-30" />
            <p>No messages yet.</p>
          </div>
        )}

        {loaded && messages.length > 0 && (
          <div className="flex flex-col gap-3">
            {messages.map((msg) => (
              <div
                key={msg._id}
                className="rounded-2xl bg-navy-800 border border-slate-700/40 overflow-hidden"
              >
                {/* Row */}
                <div
                  className="flex items-start sm:items-center gap-3 p-4 cursor-pointer hover:bg-slate-800/40 transition-colors"
                  onClick={() => setExpanded(expanded === msg._id ? null : msg._id)}
                >
                  <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-0">
                    <User size={14} className="text-accent-light" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-3">
                      <span className="text-white text-sm font-semibold truncate">{msg.name}</span>
                      <span className="text-slate-500 text-xs truncate">{msg.email}</span>
                    </div>
                    <p className="text-slate-400 text-xs truncate mt-0.5">{msg.subject}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-slate-600 text-xs hidden sm:block">{fmt(msg.createdAt)}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(msg._id) }}
                      disabled={deletingId === msg._id}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all disabled:opacity-40"
                      title="Delete"
                    >
                      {deletingId === msg._id
                        ? <span className="w-3 h-3 border border-slate-500 border-t-rose-400 rounded-full animate-spin" />
                        : <Trash2 size={13} />}
                    </button>
                  </div>
                </div>

                {/* Expanded message */}
                {expanded === msg._id && (
                  <div className="border-t border-slate-700/40 px-4 pb-4 pt-3 bg-slate-900/30">
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-2">
                      <Calendar size={11} />
                      {fmt(msg.createdAt)}
                    </div>
                    <div className="flex items-start gap-2 mb-3">
                      <Mail size={12} className="text-slate-500 mt-0.5 flex-shrink-0" />
                      <a href={`mailto:${msg.email}`} className="text-accent-light text-sm hover:underline">
                        {msg.email}
                      </a>
                    </div>
                    <div className="flex items-start gap-2 mb-3">
                      <MessageSquare size={12} className="text-slate-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300 text-xs font-semibold uppercase tracking-wider">{msg.subject}</span>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap pl-5">
                      {msg.message}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Root export ───────────────────────────────────────────────────────────────
export default function Admin() {
  const [token, setToken] = useState<string | null>(
    // Keep session alive on page refresh using sessionStorage (tab only, not persisted)
    sessionStorage.getItem('admin_token')
  )

  const handleLogin = (t: string) => {
    sessionStorage.setItem('admin_token', t)
    setToken(t)
  }

  const handleLogout = () => {
    sessionStorage.removeItem('admin_token')
    setToken(null)
  }

  if (!token) return <LoginScreen onLogin={handleLogin} />
  return <Dashboard token={token} onLogout={handleLogout} />
}
