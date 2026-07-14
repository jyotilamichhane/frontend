import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/api.js'
import PostForm from '../components/PostForm.jsx'

function EditPostPage() {
  const { id } = useParams()
  const [post, setPost] = useState(null)

  useEffect(() => {
    api.get(`/posts/${id}`).then(res => setPost(res.data))
  }, [id])

  if (!post) return <p>Loading...</p>

  return (
    <div>
      <h1>Edit Post</h1>
      <PostForm initialData={post} postId={id} />
    </div>
  )
}

export default EditPostPage
