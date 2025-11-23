import React from "react";
import AppRoutes from "./routes/AppRoutes";
import Header from "./components/shared/Header";
import { AuthProvider } from "./context/AuthContext";
import { PostProvider } from "./context/PostContext";
import "./styles/app.module.scss";

export default function App() {
  return (
    <AuthProvider>
      <PostProvider>
        <div>
          <Header />
          <AppRoutes />
        </div>
      </PostProvider>
    </AuthProvider>
  );
}
