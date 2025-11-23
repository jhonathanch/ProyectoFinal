// src/context/PostContext.js
import React, { createContext, useContext, useEffect, useState } from "react";
import { db } from "../firebaseConfig";
import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  deleteDoc,
  updateDoc,
  arrayUnion,
} from "firebase/firestore";

const PostContext = createContext();

export const usePost = () => useContext(PostContext);

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const postsCollection = collection(db, "posts");

  // Suscribirse a los posts
  const subscribeToPosts = () =>
    onSnapshot(postsCollection, (snapshot) => {
      const postsData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setPosts(postsData);
      setLoading(false);
    });

  // Crear post
  const createPost = async (content, authorId, category) => {
    await addDoc(postsCollection, {
      content,
      authorId,
      category,
      likes: [],
      comments: [],
      createdAt: new Date(),
    });
  };

  // Eliminar post
  const deletePost = async (postId) => {
    await deleteDoc(doc(db, "posts", postId));
  };

  // Dar like
  const likePost = async (postId, userId) => {
    const postRef = doc(db, "posts", postId);
    await updateDoc(postRef, { likes: arrayUnion(userId) });
  };

  // Agregar comentario
  const addComment = async (postId, userName, text) => {
    const postRef = doc(db, "posts", postId);
    await updateDoc(postRef, { comments: arrayUnion({ userName, text }) });
  };

  return (
    <PostContext.Provider
      value={{
        posts,
        loading,
        subscribeToPosts,
        createPost,
        deletePost,
        likePost,
        addComment,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};
