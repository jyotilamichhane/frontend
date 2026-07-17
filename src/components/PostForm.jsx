import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/api.js'
import { resolveImageUrl } from '../utils/media.js'

function PostForm({ initialData, postId }) {
  const navigate = useNavigate()
  const [title, setTitle] = useState(initialData?.title || '')
  const [summary, setSummary] = useState(initialData?.summary || '')
  const [content, setContent] = useState(initialData?.content || '')
  const [categoryId, setCategoryId] = useState(initialData?.category?.id ?? '')
  const [tagIds, setTagIds] = useState(initialData?.tags?.map(t => t.id) || [])
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl || '')
  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/categories').then(res => setCategories(res.data))
    api.get('/tags').then(res => setTags(res.data))
  }, [])

  const handleImageChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const formData = new FormData()
    formData.append('file', file)
    setUploading(true)
    setError('')
    try {
      const res = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setImageUrl(res.data.url)
    } catch (err) {
      setError('Image upload failed. Check the backend is running.')
    } finally {
      setUploading(false)
    }
  }

  const toggleTag = (tagId) => {
    setTagIds(prev =>
      prev.includes(tagId) ? prev.filter(t => t !== tagId) : [...prev, tagId]
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = {
      title,
      summary,
      content,
      imageUrl,
      categoryId: categoryId === '' ? null : Number(categoryId),
      tagIds
    }

    try {
      if (postId) {
        await api.put(`/posts/${postId}`, payload)
        navigate(`/posts/${postId}`)
      } else {
        const res = await api.post('/posts', payload)
        navigate(`/posts/${res.data.slug || res.data.id}`)
      }
    } catch (err) {
      setError('Failed to save post.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="post-form">
      {error && <p className="error">{error}</p>}

      <label>Title</label>
      <input value={title} onChange={e => setTitle(e.target.value)} required />

      <label>Summary</label>
      <input value={summary} onChange={e => setSummary(e.target.value)} placeholder="Short teaser shown in the post list" />

      <label>Content</label>
      <textarea rows={10} value={content} onChange={e => setContent(e.target.value)} required />

      <label>Category</label>
      <select value={categoryId} onChange={e => setCategoryId(e.target.value)}>
        <option value="">None</option>
        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>

      <label>Tags</label>
      <div className="tag-checkboxes">
        {tags.length === 0 && <p className="muted">No tags yet — add some on the Manage page.</p>}
        {tags.map(t => (
          <label key={t.id} className="tag-checkbox">
            <input
              type="checkbox"
              checked={tagIds.includes(t.id)}
              onChange={() => toggleTag(t.id)}
            />
            {t.name}
          </label>
        ))}
      </div>

      <label>Cover Image</label>
      <input type="file" accept="image/*" onChange={handleImageChange} />
      {uploading && <p>Uploading...</p>}
      {imageUrl && <img src={resolveImageUrl(imageUrl)} alt="preview" className="preview-image" />}

      <button type="submit">{postId ? 'Update Post' : 'Publish Post'}</button>
    </form>
  )
}

export default PostForm
