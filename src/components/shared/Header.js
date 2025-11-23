import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./Header.module.scss";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link to="/">StudyShare</Link>
      </div>
      <nav className={styles.nav}>
        {!user ? (
          <>
            <Link to="/login" className={styles.link}>Iniciar sesión</Link>
            <Link to="/register" className={styles.link}>Crear cuenta</Link>
          </>
        ) : (
          <>
            <span className={styles.username}>{user.displayName || user.email}</span>
            <button className={styles.logoutBtn} onClick={logout}>Cerrar sesión</button>
          </>
        )}
      </nav>
    </header>
  );
}
