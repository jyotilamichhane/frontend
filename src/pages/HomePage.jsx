import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import api from '../api/api.js'
import HeroSlider from '../components/HeroSlider.jsx'
import Sidebar from '../components/Sidebar.jsx'
import { resolveImageUrl } from '../utils/media.js'
import { getCategoryColor } from '../utils/categoryColors.js'
import { postUrl } from '../utils/postUrl.js'

const TABS = ['Latest', 'Popular', 'Trending']

function TrendingWidget({ posts }) {
  const [tab, setTab] = useState('Latest')

  const list = useMemo(() => {
    if (tab === 'Popular') {
      return [...posts].sort((a, b) => b.commentCount - a.commentCount).slice(0, 5)
    }
    if (tab === 'Trending') {
      // Simple heuristic: recent posts with at least one comment, falling back to latest
      const withComments = posts.filter(p => p.commentCount > 0)
      return (withComments.length > 0 ? withComments : posts).slice(0, 5)
    }
    return posts.slice(0, 5)
  }, [posts, tab])

  if (posts.length === 0) return null

  return (
    <div className="trending-widget">
      <div className="trending-tabs">
        {TABS.map(t => (
          <button
            key={t}
            className={`trending-tab ${tab === t ? 'trending-tab-active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="trending-list">
        {list.map(post => (
          <Link to={postUrl(post)} key={post.id} className="trending-item">
            {post.imageUrl ? (
              <img src={resolveImageUrl(post.imageUrl)} alt={post.title} />
            ) : (
              <div className="sidebar-recent-thumb-placeholder" />
            )}
            <div>
              {post.category && (
                <span
                  className="tag-badge"
                  style={{ background: getCategoryColor(post.category.name).bg, color: getCategoryColor(post.category.name).text }}
                >
                  {post.category.name}
                </span>
              )}
              <span className="trending-item-title">{post.title}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [posts, setPosts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  const selectedCategory = searchParams.get('categoryId') || ''

  useEffect(() => {
    api.get('/categories').then(res => setCategories(res.data)).catch(() => {})
  }, [])

  useEffect(() => {
    setLoading(true)
    const params = selectedCategory ? { categoryId: selectedCategory } : {}
    api.get('/posts', { params })
      .then(res => setPosts(res.data))
      .finally(() => setLoading(false))
  }, [selectedCategory])

  const selectCategory = (id) => {
    if (id) setSearchParams({ categoryId: id })
    else setSearchParams({})
  }

  return (
    <div>
      <HeroSlider />

      <TrendingWidget posts={posts} />

      {categories.length > 0 && (
        <div className="filter-pills">
          <button
            className={`pill ${selectedCategory === '' ? 'pill-active' : ''}`}
            onClick={() => selectCategory('')}
          >
            All
          </button>
          {categories.map(c => (
            <button
              key={c.id}
              className={`pill ${String(selectedCategory) === String(c.id) ? 'pill-active' : ''}`}
              onClick={() => selectCategory(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      {loading && (
        <div className="post-grid" style={{ marginBottom: '2rem' }}>
          {[1, 2, 3].map(i => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-image" />
              <div className="skeleton-line" style={{ width: '85%' }} />
              <div className="skeleton-line" />
            </div>
          ))}
        </div>
      )}

      {!loading && posts.length === 0 && (
        <div className="empty-state">
          <p>No posts yet.</p>
        </div>
      )}

      <div className="home-layout">
        <div className="post-grid">
          {posts.map(post => {
            const catColor = post.category ? getCategoryColor(post.category.name) : null
            return (
              <article key={post.id} className="post-card">
                <Link to={postUrl(post)} className="post-card-image-link">
                  {post.imageUrl ? (
                    <img src={resolveImageUrl(post.imageUrl)} alt={post.title} />
                  ) : (
                    <div className="post-card-placeholder" />
                  )}
                </Link>
                <div className="post-card-body">
                  <div className="post-pill-row">
                    {post.category && (
                      <span className="tag-badge" style={{ background: catColor.bg, color: catColor.text }}>
                        {post.category.name}
                      </span>
                    )}
                    {post.tags.slice(0, 2).map(t => {
                      const c = getCategoryColor(t.name)
                      return (
                        <span key={t.id} className="tag-badge" style={{ background: c.bg, color: c.text }}>
                          {t.name}
                        </span>
                      )
                    })}
                  </div>
                  <h2><Link to={postUrl(post)}>{post.title}</Link></h2>
                  <div className="meta">
                    <span>{new Date(post.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                    <span>·</span>
                    <span className="comment-count">💬 {post.commentCount} comments</span>
                  </div>
                  {post.summary && <p className="post-summary">{post.summary}</p>}
                </div>
              </article>
            )
          })}
        </div>

        <Sidebar />
      </div>
    </div>
  )
}

export default HomePage
