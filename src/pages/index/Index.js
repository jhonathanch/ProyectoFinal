import React from "react";
import styles from "./Index.module.scss";
import { Link } from "react-router-dom";
import { FaChalkboardTeacher, FaComments, FaBook } from "react-icons/fa";
import AnimatedBackground from "../../components/shared/AnimatedBackground";

export default function Index() {
  return (
    <div className={styles.heroWrapper}>
      {/* Fondo de partículas */}
      <AnimatedBackground />

      {/* Hero principal */}
      <section className={styles.hero}>
        <h1 className={styles.title}>
          StudyShare — <span>Compartir, aprender, ayudar</span>
        </h1>

        <p className={styles.subtitle}>
          Plataforma para que estudiantes y profesores suban tareas, pidan ayuda
          y colaboren en tiempo real. Conéctate con la comunidad y mejora tu aprendizaje.
        </p>

        <div className={styles.btnGroup}>
          <Link to="/register" className={styles.btnPrimary}>Crear cuenta</Link>
          <Link to="/login" className={styles.btnSecondary}>Iniciar sesión</Link>
        </div>
      </section>

      {/* Sección de características */}
      <section className={styles.features}>
        <div className={styles.featureCard}>
          <FaChalkboardTeacher size={50} className={styles.featureIcon} />
          <h3>Publica tareas</h3>
          <p>Sube tus tareas o dudas y recibe ayuda de la comunidad.</p>
        </div>

        <div className={styles.featureCard}>
          <FaComments size={50} className={styles.featureIcon} />
          <h3>Chat en tiempo real</h3>
          <p>Comunícate al instante con estudiantes y profesores.</p>
        </div>

        <div className={styles.featureCard}>
          <FaBook size={50} className={styles.featureIcon} />
          <h3>Filtrado por materia</h3>
          <p>Organiza y busca tareas por asignatura o urgencia.</p>
        </div>
      </section>
    </div>
  );
}
