import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import Sidebar from "../components/Sidebar.jsx";
import { resolveImageUrl } from "../utils/media.js";
import { postUrl } from "../utils/postUrl.js";

function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentContent, setCommentContent] = useState("");

  const loadPost = () => {
    api.get(`/posts/${id}`).then((res) => setPost(res.data));
  };

  useEffect(() => {
    loadPost();
  }, [id]);

  useEffect(() => {
    if (!post) return;
    const params = post.category ? { categoryId: post.category.id } : {};
    api.get("/posts", { params }).then((res) => {
      setRelatedPosts(
        res.data.filter((p) => String(p.id) !== String(post.id)).slice(0, 3),
      );
    });
  }, [post, id]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this post?")) return;
    await api.delete(`/posts/${post.id}`);
    navigate("/");
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentAuthor.trim() || !commentContent.trim()) return;
    await api.post(`/posts/${post.id}/comments`, {
      authorName: commentAuthor,
      content: commentContent,
    });
    setCommentAuthor("");
    setCommentContent("");
    loadPost();
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return;
    await api.delete(`/posts/${post.id}/comments/${commentId}`);
    loadPost();
  };

  if (!post) return <p className="muted">Loading…</p>;

  return (
    <div>
      <section
        className="post-hero"
        style={
          post.imageUrl
            ? { backgroundImage: `url(${resolveImageUrl(post.imageUrl)})` }
            : undefined
        }
      >
        <div className="post-hero-overlay">
          <div className="post-hero-meta">
            {post.category && (
              <span className="tag-badge">{post.category.name}</span>
            )}
            <span>
              {new Date(post.createdAt).toLocaleDateString(undefined, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
          <h1>{post.title}</h1>
        </div>
      </section>

      <div className="post-layout">
        <article className="post-main">
          <div className="content">{post.content}</div>

          {post.tags.length > 0 && (
            <div className="post-tags-row">
              {post.tags.map((t) => (
                <span key={t.id} className="tag-badge tag-badge-muted">
                  {t.name}
                </span>
              ))}
            </div>
          )}

          {isAuthenticated && (
            <div className="post-actions">
              <Link to={`/edit/${post.id}`}>Edit</Link>
              <button onClick={handleDelete}>Delete</button>
            </div>
          )}
          <div className="post-actions">
            <span className="related-post-date">
              {new Date(post.createdAt).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          <section className="comments">
            <h3>Comments ({post.comments.length})</h3>
            {post.comments.map((c) => (
              <div key={c.id} className="comment">
                <strong>{c.authorName}</strong>
                <p>{c.content}</p>
                <span>{new Date(c.createdAt).toLocaleString()}</span>
                {isAuthenticated && (
                  <button
                    className="delete-btn"
                    onClick={() => handleDeleteComment(c.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}

            <form onSubmit={handleAddComment} className="comment-form">
              <input
                placeholder="Your name"
                value={commentAuthor}
                onChange={(e) => setCommentAuthor(e.target.value)}
              />
              <textarea
                placeholder="Write a comment..."
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
              />
              <button type="submit">Post Comment</button>
            </form>
          </section>

          {relatedPosts.length > 0 && (
            <section className="related-posts">
              <h3>Related Posts</h3>
              <div className="related-posts-grid">
                {relatedPosts.map((p) => (
                  <Link
                    to={postUrl(p)}
                    key={p.id}
                    className="related-post-card"
                  >
                    {p.imageUrl ? (
                      <img src={resolveImageUrl(p.imageUrl)} alt={p.title} />
                    ) : (
                      <div className="post-card-placeholder" />
                    )}
                    <div className="related-post-body">
                      <span className="related-post-date">
                        {new Date(p.createdAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <h4>{p.title}</h4>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        <Sidebar excludePostId={post.id} />
      </div>
    </div>
  );
}

export default PostPage;
