// src/components/posts/PostsPanel.jsx
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import styles from "./PostsPanel.module.scss";

export default function PostsPanel() {
  const user = useSelector(s => s.auth.user);
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState([]);

  // Cargar desde localStorage al iniciar
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(saved);
  }, []);

  // Guardar automáticamente cada vez que cambian
  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const submit = e => {
    e.preventDefault();
    if (!content.trim()) return;

    const newPost = {
      id: Date.now(),
      author: user?.email || "Anónimo",
      content,
      date: new Date().toLocaleString(),
    };

    setPosts([newPost, ...posts]);
    setContent("");
  };

  return (
    <div className="feed-container">
      <div className="create-post-card">
        <h2>Crear publicación</h2>

        <form onSubmit={submit}>
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="¿Qué deseas compartir?"
          ></textarea>

          <button type="submit">Publicar</button>
        </form>
      </div>

      <div className="posts-list">
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <div className="post-header">
              <div className="avatar">{post.author[0].toUpperCase()}</div>
              <div>
                <strong>{post.author}</strong>
                <span className="post-date">{post.date}</span>
              </div>
            </div>

            <p className="post-content">{post.content}</p>

            <div className="post-actions">
              <button>👍 Me gusta</button>
              <button>💬 Comentar</button>
              <button>🔗 Compartir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
