import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import { resolveImageUrl } from '../utils/media.js'

function getYouTubeEmbedUrl(url) {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/)
  return match ? `https://www.youtube.com/embed/${match[1]}` : null
}

function VideosPage() {
  const { isAuthenticated } = useAuth()
  const [videos, setVideos] = useState([])
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)

  const load = (type) => {
    setLoading(true)
    const params = type ? { type } : {}
    api.get('/videos', { params }).then(res => setVideos(res.data)).finally(() => setLoading(false))
  }

  useEffect(() => { load(filter) }, [filter])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this video?')) return
    await api.delete(`/videos/${id}`)
    load(filter)
  }

  return (
    <div>
      <section className="hero">
        <h1>Videos</h1>
        <p>YouTube tutorials and personal recordings on .NET, SQL, and Azure.</p>
      </section>

      <div className="filter-pills">
        <button className={`pill ${filter === '' ? 'pill-active' : ''}`} onClick={() => setFilter('')}>All</button>
        <button className={`pill ${filter === 'YouTube' ? 'pill-active' : ''}`} onClick={() => setFilter('YouTube')}>YouTube</button>
        <button className={`pill ${filter === 'Personal' ? 'pill-active' : ''}`} onClick={() => setFilter('Personal')}>Personal</button>
      </div>

      {isAuthenticated && (
        <div className="page-toolbar">
          <Link to="/videos/create" className="new-post-btn">+ New Video</Link>
        </div>
      )}

      {loading && <p className="muted">Loading videos…</p>}
      {!loading && videos.length === 0 && (
        <div className="empty-state"><p>No videos yet.</p></div>
      )}

      <div className="post-grid">
        {videos.map(video => {
          const embedUrl = video.type === 0 || video.type === 'YouTube' ? getYouTubeEmbedUrl(video.url) : null
          return (
            <article key={video.id} className="post-card">
              <div className="video-embed-wrap">
                {embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (video.type === 1 || video.type === 'Personal') ? (
                  <video controls src={resolveImageUrl(video.url)} />
                ) : (
                  <a href={video.url} target="_blank" rel="noreferrer" className="post-card-placeholder" />
                )}
              </div>
              <div className="post-card-body">
                <h2>{video.title}</h2>
                {video.description && <p className="post-summary">{video.description}</p>}
                {isAuthenticated && (
                  <div className="post-card-footer">
                    <Link to={`/videos/edit/${video.id}`} className="pill">Edit</Link>
                    <button className="delete-btn" onClick={() => handleDelete(video.id)}>Delete</button>
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default VideosPage
