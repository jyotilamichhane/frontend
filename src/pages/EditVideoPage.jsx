import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/api.js'
import VideoForm from '../components/VideoForm.jsx'

function EditVideoPage() {
  const { id } = useParams()
  const [video, setVideo] = useState(null)

  useEffect(() => {
    api.get(`/videos/${id}`).then(res => setVideo(res.data))
  }, [id])

  if (!video) return <p className="muted">Loading...</p>

  return (
    <div>
      <h1>Edit Video</h1>
      <VideoForm initialData={video} videoId={id} />
    </div>
  )
}

export default EditVideoPage
