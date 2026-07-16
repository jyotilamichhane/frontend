import { useEffect, useState } from 'react'
import api from '../api/api.js'
import { resolveImageUrl } from '../utils/media.js'

function ManagePage() {
  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])
  const [newCategory, setNewCategory] = useState('')
  const [newTag, setNewTag] = useState('')

  const [slides, setSlides] = useState([])
  const [slideTitle, setSlideTitle] = useState('')
  const [slideSubtitle, setSlideSubtitle] = useState('')
  const [slideImageUrl, setSlideImageUrl] = useState('')
  const [slideLinkUrl, setSlideLinkUrl] = useState('')
  const [slideLinkText, setSlideLinkText] = useState('')
  const [slideUploading, setSlideUploading] = useState(false)

  const [settings, setSettings] = useState(null)
  const [settingsSaved, setSettingsSaved] = useState(false)

  const load = () => {
    api.get('/categories').then(res => setCategories(res.data))
    api.get('/tags').then(res => setTags(res.data))
    api.get('/slides').then(res => setSlides(res.data))
    api.get('/sitesettings').then(res => setSettings(res.data))
  }

  useEffect(() => { load() }, [])

  const addCategory = async (e) => {
    e.preventDefault()
    if (!newCategory.trim()) return
    await api.post('/categories', { name: newCategory })
    setNewCategory('')
    load()
  }

  const addTag = async (e) => {
    e.preventDefault()
    if (!newTag.trim()) return
    await api.post('/tags', { name: newTag })
    setNewTag('')
    load()
  }

  const deleteCategory = async (id) => {
    await api.delete(`/categories/${id}`)
    load()
  }

  const deleteTag = async (id) => {
    await api.delete(`/tags/${id}`)
    load()
  }

  const handleSlideImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const formData = new FormData()
    formData.append('file', file)
    setSlideUploading(true)
    try {
      const res = await api.post('/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      setSlideImageUrl(res.data.url)
    } finally {
      setSlideUploading(false)
    }
  }

  const addSlide = async (e) => {
    e.preventDefault()
    if (!slideTitle.trim() || !slideImageUrl) return
    await api.post('/slides', {
      title: slideTitle,
      subtitle: slideSubtitle,
      imageUrl: slideImageUrl,
      linkUrl: slideLinkUrl,
      linkText: slideLinkText,
      sortOrder: slides.length + 1
    })
    setSlideTitle('')
    setSlideSubtitle('')
    setSlideImageUrl('')
    setSlideLinkUrl('')
    setSlideLinkText('')
    load()
  }

  const deleteSlide = async (id) => {
    await api.delete(`/slides/${id}`)
    load()
  }

  const updateSettingsField = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }))
  }

  const saveSettings = async (e) => {
    e.preventDefault()
    await api.put('/sitesettings', settings)
    setSettingsSaved(true)
    setTimeout(() => setSettingsSaved(false), 2000)
  }

  return (
    <div className="manage-page">
      <section>
        <h2>Categories</h2>
        <form onSubmit={addCategory} className="inline-form">
          <input value={newCategory} onChange={e => setNewCategory(e.target.value)} placeholder="New category name" />
          <button type="submit">Add</button>
        </form>
        <ul>
          {categories.map(c => (
            <li key={c.id}>
              {c.name}
              <button className="delete-btn" onClick={() => deleteCategory(c.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Tags</h2>
        <form onSubmit={addTag} className="inline-form">
          <input value={newTag} onChange={e => setNewTag(e.target.value)} placeholder="New tag name" />
          <button type="submit">Add</button>
        </form>
        <ul>
          {tags.map(t => (
            <li key={t.id}>
              {t.name}
              <button className="delete-btn" onClick={() => deleteTag(t.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Header Slides</h2>
        <p className="muted" style={{ textAlign: 'left', marginBottom: '1rem' }}>
          These rotate automatically at the top of the homepage.
        </p>
        <form onSubmit={addSlide} className="post-form">
          <label>Title</label>
          <input value={slideTitle} onChange={e => setSlideTitle(e.target.value)} required />

          <label>Subtitle</label>
          <input value={slideSubtitle} onChange={e => setSlideSubtitle(e.target.value)} />

          <label>Image</label>
          <input type="file" accept="image/*" onChange={handleSlideImageUpload} />
          {slideUploading && <p>Uploading...</p>}
          {slideImageUrl && <img src={resolveImageUrl(slideImageUrl)} alt="preview" className="preview-image" />}

          <label>Button Link (optional, e.g. /courses)</label>
          <input value={slideLinkUrl} onChange={e => setSlideLinkUrl(e.target.value)} placeholder="/courses" />

          <label>Button Text (optional, e.g. Browse Courses)</label>
          <input value={slideLinkText} onChange={e => setSlideLinkText(e.target.value)} placeholder="Browse Courses" />

          <button type="submit">Add Slide</button>
        </form>

        <ul style={{ marginTop: '1.5rem' }}>
          {slides.map(s => (
            <li key={s.id}>
              {s.title}
              <button className="delete-btn" onClick={() => deleteSlide(s.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Site Settings (Footer)</h2>
        {settings && (
          <form onSubmit={saveSettings} className="post-form">
            <label>About Us</label>
            <textarea
              rows={4}
              value={settings.aboutUs || ''}
              onChange={e => updateSettingsField('aboutUs', e.target.value)}
            />

            <label>Contact Email</label>
            <input
              type="email"
              value={settings.contactEmail || ''}
              onChange={e => updateSettingsField('contactEmail', e.target.value)}
            />

            <label>Contact Phone</label>
            <input
              value={settings.contactPhone || ''}
              onChange={e => updateSettingsField('contactPhone', e.target.value)}
            />

            <label>LinkedIn URL</label>
            <input value={settings.linkedInUrl || ''} onChange={e => updateSettingsField('linkedInUrl', e.target.value)} />

            <label>YouTube URL</label>
            <input value={settings.youTubeUrl || ''} onChange={e => updateSettingsField('youTubeUrl', e.target.value)} />

            <label>GitHub URL</label>
            <input value={settings.gitHubUrl || ''} onChange={e => updateSettingsField('gitHubUrl', e.target.value)} />

            <label>Twitter (X) URL</label>
            <input value={settings.twitterUrl || ''} onChange={e => updateSettingsField('twitterUrl', e.target.value)} />

            <label>Facebook URL</label>
            <input value={settings.facebookUrl || ''} onChange={e => updateSettingsField('facebookUrl', e.target.value)} />

            <button type="submit">Save Settings</button>
            {settingsSaved && <p className="muted">Saved.</p>}
          </form>
        )}
      </section>
    </div>
  )
}

export default ManagePage
