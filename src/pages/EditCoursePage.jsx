import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/api.js'
import CourseForm from '../components/CourseForm.jsx'

function EditCoursePage() {
  const { id } = useParams()
  const [course, setCourse] = useState(null)

  useEffect(() => {
    api.get(`/courses/${id}`).then(res => setCourse(res.data))
  }, [id])

  if (!course) return <p className="muted">Loading...</p>

  return (
    <div>
      <h1>Edit Course</h1>
      <CourseForm initialData={course} courseId={id} />
    </div>
  )
}

export default EditCoursePage
