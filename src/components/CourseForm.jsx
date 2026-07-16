import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/api.js'
import { resolveImageUrl } from '../utils/media.js'

function CourseForm({ initialData, courseId }) {
  const navigate = useNavigate()
  const [title, setTitle] = useState(initialData?.title || '')
  const [description, setDescription] = useState(initialData?.description || '')
  const [url, setUrl] = useState(initialData?.url || '')
  const [level, setLevel] = useState(initialData?.level || '')
  const [technology, setTechnology] = useState(initialData?.technology || '')
  const [thumbnailUrl, setThumbnailUrl] = useState(initialData?.thumbnailUrl || '')
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const handleImageChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const formData = new FormData()
    formData.append('file', file)
    setUploading(true)
    setError('')
    try {
      const res = await api.post('/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      setThumbnailUrl(res.data.url)
    } catch (err) {
      setError('Image upload failed.')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = { title, description, url, level, technology, thumbnailUrl }
    try {
      if (courseId) {
        await api.put(`/courses/${courseId}`, payload)
      } else {
        await api.post('/courses', payload)
      }
      navigate('/courses')
    } catch (err) {
      setError('Failed to save course.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="post-form">
      {error && <p className="error">{error}</p>}

      <label>Title</label>
      <input value={title} onChange={e => setTitle(e.target.value)} required />

      <label>Description</label>
      <textarea rows={5} value={description} onChange={e => setDescription(e.target.value)} required />

      <label>Technology (e.g. .NET, Azure, SQL Server)</label>
      <input value={technology} onChange={e => setTechnology(e.target.value)} />

      <label>Level (e.g. Beginner, Intermediate, Advanced)</label>
      <input value={level} onChange={e => setLevel(e.target.value)} />

      <label>Course URL (external link)</label>
      <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://..." />

      <label>Thumbnail Image</label>
      <input type="file" accept="image/*" onChange={handleImageChange} />
      {uploading && <p>Uploading...</p>}
      {thumbnailUrl && <img src={resolveImageUrl(thumbnailUrl)} alt="preview" className="preview-image" />}

      <button type="submit">{courseId ? 'Update Course' : 'Publish Course'}</button>
    </form>
  )
}

export default CourseForm
