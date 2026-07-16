import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import { resolveImageUrl } from '../utils/media.js'

function CoursesPage() {
  const { isAuthenticated } = useAuth()
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    api.get('/courses').then(res => setCourses(res.data)).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this course?')) return
    await api.delete(`/courses/${id}`)
    load()
  }

  return (
    <div>
      <section className="hero">
        <h1>Courses</h1>
        <p>Hands-on courses covering .NET, SQL Server, and Azure.</p>
      </section>

      {isAuthenticated && (
        <div className="page-toolbar">
          <Link to="/courses/create" className="new-post-btn">+ New Course</Link>
        </div>
      )}

      {loading && <p className="muted">Loading courses…</p>}
      {!loading && courses.length === 0 && (
        <div className="empty-state"><p>No courses published yet.</p></div>
      )}

      <div className="post-grid">
        {courses.map(course => (
          <article key={course.id} className="post-card">
            {course.thumbnailUrl ? (
              <div className="post-card-image-link">
                <img src={resolveImageUrl(course.thumbnailUrl)} alt={course.title} />
              </div>
            ) : (
              <div className="post-card-placeholder" />
            )}
            <div className="post-card-body">
              <div className="meta">
                {course.technology && <span className="tag-badge">{course.technology}</span>}
                {course.level && <span className="tag-badge tag-badge-muted">{course.level}</span>}
              </div>
              <h2>{course.title}</h2>
              <p className="post-summary">{course.description}</p>
              <div className="post-card-footer">
                {course.url && (
                  <a href={course.url} target="_blank" rel="noreferrer" className="pill pill-active">
                    View Course
                  </a>
                )}
                {isAuthenticated && (
                  <>
                    <Link to={`/courses/edit/${course.id}`} className="pill">Edit</Link>
                    <button className="delete-btn" onClick={() => handleDelete(course.id)}>Delete</button>
                  </>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default CoursesPage
