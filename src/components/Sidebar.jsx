import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/api.js'

function Sidebar({ excludePostId }) {
  const [recentPosts, setRecentPosts] = useState([])
  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])

  useEffect(() => {
    api.get('/posts').then(res => setRecentPosts(res.data.slice(0, 5)))
    api.get('/categories').then(res => setCategories(res.data))
    api.get('/tags').then(res => setTags(res.data))
  }, [])

  const filteredRecent = recentPosts.filter(p => String(p.id) !== String(excludePostId)).slice(0, 4)

  return (
    <aside className="sidebar">
      <div className="sidebar-box">
        <h3>Recent Posts</h3>
        <ul className="sidebar-recent-list">
          {filteredRecent.map(p => (
            <li key={p.id}>
              <Link to={`/posts/${p.id}`} className="sidebar-recent-item">
                {p.imageUrl ? (
                  <img src={`http://localhost:5000${p.imageUrl}`} alt={p.title} />
                ) : (
                  <div className="sidebar-recent-thumb-placeholder" />
                )}
                <div>
                  <span className="sidebar-recent-title">{p.title}</span>
                  <span className="sidebar-recent-date">
                    {new Date(p.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
              </Link>
            </li>
          ))}
          {filteredRecent.length === 0 && <li className="muted">No other posts yet.</li>}
        </ul>
      </div>

      {categories.length > 0 && (
        <div className="sidebar-box">
          <h3>Categories</h3>
          <ul className="sidebar-plain-list">
            {categories.map(c => (
              <li key={c.id}>
                <Link to={`/?categoryId=${c.id}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tags.length > 0 && (
        <div className="sidebar-box">
          <h3>Tags</h3>
          <div className="sidebar-tag-cloud">
            {tags.map(t => (
              <span key={t.id} className="tag-badge tag-badge-muted">{t.name}</span>
            ))}
          </div>
        </div>
      )}

      <div className="sidebar-box sidebar-newsletter">
        <h3>Stay in the loop</h3>
        <p>Get new posts on .NET, SQL, and Azure straight to your inbox.</p>
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </aside>
  )
}

export default Sidebar
