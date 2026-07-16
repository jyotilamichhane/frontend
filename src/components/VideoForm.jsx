import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/api.js'
import { resolveImageUrl } from '../utils/media.js'

function VideoForm({ initialData, videoId }) {
  const navigate = useNavigate()
  const [title, setTitle] = useState(initialData?.title || '')
  const [description, setDescription] = useState(initialData?.description || '')
  const [type, setType] = useState(
    initialData?.type === 1 || initialData?.type === 'Personal' ? 'Personal' : 'YouTube'
  )
  const [url, setUrl] = useState(initialData?.url || '')
  const [thumbnailUrl, setThumbnailUrl] = useState(initialData?.thumbnailUrl || '')
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const handleFileChange = async (e, target) => {
    const file = e.target.files[0]
    if (!file) return
    const formData = new FormData()
    formData.append('file', file)
    setUploading(true)
    setError('')
    try {
      const res = await api.post('/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      if (target === 'thumbnail') setThumbnailUrl(res.data.url)
      else setUrl(res.data.url)
    } catch (err) {
      setError('Upload failed.')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = { title, description, type, url, thumbnailUrl }
    try {
      if (videoId) {
        await api.put(`/videos/${videoId}`, payload)
      } else {
        await api.post('/videos', payload)
      }
      navigate('/videos')
    } catch (err) {
      setError('Failed to save video.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="post-form">
      {error && <p className="error">{error}</p>}

      <label>Title</label>
      <input value={title} onChange={e => setTitle(e.target.value)} required />

      <label>Description</label>
      <textarea rows={4} value={description} onChange={e => setDescription(e.target.value)} />

      <label>Type</label>
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="YouTube">YouTube</option>
        <option value="Personal">Personal (uploaded file)</option>
      </select>

      {type === 'YouTube' ? (
        <>
          <label>YouTube URL</label>
          <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://www.youtube.com/watch?v=..." required />
        </>
      ) : (
        <>
          <label>Video File (note: 5MB upload limit — for larger files, host elsewhere and paste the link below instead)</label>
          <input type="file" accept="video/*" onChange={(e) => handleFileChange(e, 'video')} />
          <input value={url} onChange={e => setUrl(e.target.value)} placeholder="or paste a hosted video URL" required />
        </>
      )}

      <label>Thumbnail Image (optional)</label>
      <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'thumbnail')} />
      {uploading && <p>Uploading...</p>}
      {thumbnailUrl && <img src={resolveImageUrl(thumbnailUrl)} alt="preview" className="preview-image" />}

      <button type="submit">{videoId ? 'Update Video' : 'Publish Video'}</button>
    </form>
  )
}

export default VideoForm
