import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../api/api.js";

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const selectedCategory = searchParams.get("categoryId") || "";

  useEffect(() => {
    api
      .get("/categories")
      .then((res) => setCategories(res.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = selectedCategory ? { categoryId: selectedCategory } : {};
    api
      .get("/posts", { params })
      .then((res) => setPosts(res.data))
      .finally(() => setLoading(false));
  }, [selectedCategory]);

  const selectCategory = (id) => {
    if (id) setSearchParams({ categoryId: id });
    else setSearchParams({});
  };

  return (
    <div>
      <section className="hero">
        <h1>CodeWithJyoti</h1>
        <p>
          .NET, SQL &amp; Azure — tutorials, deep dives, and things I've learned
          building real systems.
        </p>
      </section>

      {categories.length > 0 && (
        <div className="filter-pills">
          <button
            className={`pill ${selectedCategory === "" ? "pill-active" : ""}`}
            onClick={() => selectCategory("")}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              className={`pill ${String(selectedCategory) === String(c.id) ? "pill-active" : ""}`}
              onClick={() => selectCategory(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      {loading && <p className="muted">Loading posts…</p>}

      {!loading && posts.length === 0 && (
        <div className="empty-state">
          <p>No posts yet.</p>
        </div>
      )}

      <div className="post-grid">
        {posts.map((post) => (
          <article key={post.id} className="post-card">
            <Link to={`/posts/${post.id}`} className="post-card-image-link">
              {post.imageUrl ? (
                <img
                  src={`http://localhost:5000${post.imageUrl}`}
                  alt={post.title}
                />
              ) : (
                <div className="post-card-placeholder" />
              )}
            </Link>
            <div className="post-card-body">
              <div className="meta">
                <span>
                  {new Date(post.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
                {post.category && (
                  <span className="tag-badge">{post.category.name}</span>
                )}
              </div>
              <h2>
                <Link to={`/posts/${post.id}`}>{post.title}</Link>
              </h2>
              {post.summary && <p className="post-summary">{post.summary}</p>}
              <div className="post-card-footer">
                {post.tags.slice(0, 3).map((t) => (
                  <span key={t.id} className="tag-badge tag-badge-muted">
                    {t.name}
                  </span>
                ))}
                <span className="comment-count">💬 {post.commentCount}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
