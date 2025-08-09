import React from 'react'

export default function BookCard({ book, onLike, onDislike }) {
  const title = book.title || book.isbn
  const authors = book.authors || book.author || ''
  const categories = (book.categories || '').toString()
  const img = book.thumbnail || book.image_url_m
  const description = (book.description || '').toString()

  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, overflow: 'hidden', background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column' }}>
      {img ? (
        <img src={img} alt={title} style={{ width: '100%', height: 240, objectFit: 'cover' }} />
      ) : (
        <div style={{ width: '100%', height: 240, background: '#f1f5f9' }} />
      )}
      <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontWeight: 700, fontSize: 16, lineHeight: '1.2' }}>{title}</div>
        {authors && <div style={{ color: '#374151', fontSize: 13 }}>By {authors}</div>}
        {categories && <div style={{ color: '#6b7280', fontSize: 12 }}>{categories}</div>}
        {description && (
          <div style={{ color: '#4b5563', fontSize: 13, display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {description}
          </div>
        )}
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <button onClick={onLike} style={{ flex: 1, background: '#16a34a', color: 'white', border: 0, borderRadius: 8, padding: '8px 10px' }}>👍 Like</button>
          <button onClick={onDislike} style={{ flex: 1, background: '#dc2626', color: 'white', border: 0, borderRadius: 8, padding: '8px 10px' }}>👎 Dislike</button>
        </div>
      </div>
    </div>
  )}


