import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import BookCard from './components/BookCard.jsx'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'
const DEFAULT_USER_ID = import.meta.env.VITE_USER_ID || 'test_user'

export default function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState({ like_rate: 0, last_reward: 0, total_interactions: 0 })

  const fetchRecs = async () => {
    setLoading(true)
    try {
      const { data } = await axios.get(`${BACKEND_URL}/recommend`, { params: { user_id: DEFAULT_USER_ID, n: 10 } })
      setBooks(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecs()
  }, [])

  const handleFeedback = async (isbn, action) => {
    const { data } = await axios.post(`${BACKEND_URL}/feedback`, { user_id: DEFAULT_USER_ID, isbn, action })
    setBooks(data.recommendations)
    setStatus(data.status)
  }

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif', padding: 16 }}>
      <h2>Book Recommendations</h2>
      <div style={{ marginBottom: 12, fontSize: 14 }}>
        <b>Status:</b> likes {Math.round(status.like_rate * 100)}% · last reward {status.last_reward} · interactions {status.total_interactions}
      </div>
      <button onClick={fetchRecs} disabled={loading}>
        Refresh
      </button>
      {loading && <div>Loading...</div>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16, marginTop: 16 }}>
        {books.map((b) => (
          <BookCard key={b.isbn} book={b} onLike={() => handleFeedback(b.isbn, 'like')} onDislike={() => handleFeedback(b.isbn, 'dislike')} />
        ))}
      </div>
    </div>
  )
}


