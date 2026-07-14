import { useEffect, useState } from 'react'
import api from '../api/api.js'

function ManagePage() {
  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])
  const [newCategory, setNewCategory] = useState('')
  const [newTag, setNewTag] = useState('')

  const load = () => {
    api.get('/categories').then(res => setCategories(res.data))
    api.get('/tags').then(res => setTags(res.data))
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
    </div>
  )
}

export default ManagePage
