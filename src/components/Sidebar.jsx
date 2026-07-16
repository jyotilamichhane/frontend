import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api.js";
import { resolveImageUrl } from "../utils/media.js";

function Sidebar({ excludePostId }) {
  const [recentPosts, setRecentPosts] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    api.get("/posts").then((res) => {
      setRecentPosts(res.data.slice(0, 5));
      setAllPosts(res.data);
    });
    api.get("/categories").then((res) => setCategories(res.data));
    api.get("/tags").then((res) => setTags(res.data));
    api
      .get("/sitesettings")
      .then((res) => setSettings(res.data))
      .catch(() => {});
  }, []);

  const filteredRecent = recentPosts
    .filter((p) => String(p.id) !== String(excludePostId))
    .slice(0, 4);

  const categoryCounts = useMemo(() => {
    const counts = {};
    allPosts.forEach((p) => {
      if (p.category) counts[p.category.id] = (counts[p.category.id] || 0) + 1;
    });
    return counts;
  }, [allPosts]);

  const archives = useMemo(() => {
    const counts = {};
    allPosts.forEach((p) => {
      const d = new Date(p.createdAt);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const label = d.toLocaleDateString(undefined, {
        month: "long",
        year: "numeric",
      });
      counts[key] = counts[key] || { label, count: 0 };
      counts[key].count += 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[0].localeCompare(a[0]))
      .slice(0, 6);
  }, [allPosts]);

  return (
    <aside className="sidebar">
      {settings?.aboutUs && (
        <div className="sidebar-box sidebar-about">
          <div className="sidebar-avatar">CJ</div>
          <h3>About CodeWithJyoti</h3>
          <p>{settings.aboutUs}</p>
        </div>
      )}

      <div className="sidebar-box">
        <h3>Recent Posts</h3>
        <ul className="sidebar-recent-list">
          {filteredRecent.map((p) => (
            <li key={p.id}>
              <Link to={`/posts/${p.id}`} className="sidebar-recent-item">
                {p.imageUrl ? (
                  <img src={resolveImageUrl(p.imageUrl)} alt={p.title} />
                ) : (
                  <div className="sidebar-recent-thumb-placeholder" />
                )}
                <div>
                  <span className="sidebar-recent-title">{p.title}</span>
                  <span className="sidebar-recent-date">
                    {new Date(p.createdAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </Link>
            </li>
          ))}
          {filteredRecent.length === 0 && (
            <li className="muted">No other posts yet.</li>
          )}
        </ul>
      </div>

      {categories.length > 0 && (
        <div className="sidebar-box">
          <h3>Categories</h3>
          <ul className="sidebar-plain-list sidebar-count-list">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/?categoryId=${c.id}`}>{c.name}</Link>
                <span className="sidebar-count">
                  {categoryCounts[c.id] || 0}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {archives.length > 0 && (
        <div className="sidebar-box">
          <h3>Archives</h3>
          <ul className="sidebar-plain-list sidebar-count-list">
            {archives.map(([key, data]) => (
              <li key={key}>
                <span>{data.label}</span>
                <span className="sidebar-count">{data.count}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tags.length > 0 && (
        <div className="sidebar-box">
          <h3>Tags</h3>
          <div className="sidebar-tag-cloud">
            {tags.map((t) => (
              <span key={t.id} className="tag-badge tag-badge-muted">
                {t.name}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="sidebar-box sidebar-newsletter">
        <h3>Stay in the loop</h3>
        <p>Get new posts on .NET, SQL, and Azure straight to your inbox.</p>
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </aside>
  );
}

export default Sidebar;
