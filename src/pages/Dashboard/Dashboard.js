import React, { useEffect, useState } from "react";
import { usePost } from "../../context/PostContext";
import { useAuth } from "../../context/AuthContext";
import styles from "./Dashboard.module.scss";

export default function Dashboard() {
  const { user } = useAuth();
  const { posts, loading, subscribeToPosts, createPost, deletePost, likePost, addComment } = usePost();

  const [newPost, setNewPost] = useState("");
  const [newCategory, setNewCategory] = useState("General");
  const [commentText, setCommentText] = useState({});

  const categories = ["General", "Matemáticas", "Programación", "Ciencias", "Arte", "Otros"];

  // Suscribirse a los posts
  useEffect(() => {
    const unsubscribe = subscribeToPosts();
    return () => unsubscribe();
  }, [subscribeToPosts]);

  const handleCreatePost = async () => {
    if (!newPost || !newCategory) return;
    await createPost(newPost, user.displayName || user.email, newCategory);
    setNewPost("");
    setNewCategory("General");
  };

  const handleAddComment = async (postId) => {
    const text = commentText[postId];
    if (!text) return;
    await addComment(postId, user.displayName || user.email, text);
    setCommentText({ ...commentText, [postId]: "" });
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.newPost}>
        <input
          type="text"
          placeholder="Escribe tu publicación..."
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />
        <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button onClick={handleCreatePost}>Publicar</button>
      </div>

      {loading && <p>Cargando posts...</p>}

      <div className={styles.posts}>
        {posts.map((post) => (
          <div key={post.id} className={styles.postCard}>
            <div className={styles.postHeader}>
              <h4>{post.authorId}</h4>
              <ul className={styles.categoryList}>
                <li>{post.category}</li>
              </ul>
            </div>
            <p>{post.content}</p>

            <div className={styles.postActions}>
              <button onClick={() => likePost(post.id, user.displayName || user.email)}>
                👍 {post.likes?.length || 0}
              </button>
              <button onClick={() => deletePost(post.id)}>🗑️ Eliminar</button>
            </div>

            <div className={styles.comments}>
              {post.comments?.map((c, i) => (
                <div key={i} className={styles.comment}>
                  <strong>{c.userName}: </strong> {c.text}
                </div>
              ))}
              <input
                type="text"
                placeholder="Escribe un comentario..."
                value={commentText[post.id] || ""}
                onChange={(e) =>
                  setCommentText({ ...commentText, [post.id]: e.target.value })
                }
              />
              <button onClick={() => handleAddComment(post.id)}>Comentar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
