import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import PostPage from "./pages/PostPage.jsx";
import CreatePostPage from "./pages/CreatePostPage.jsx";
import EditPostPage from "./pages/EditPostPage.jsx";
import ManagePage from "./pages/ManagePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import CoursesPage from "./pages/CoursesPage.jsx";
import CreateCoursePage from "./pages/CreateCoursePage.jsx";
import EditCoursePage from "./pages/EditCoursePage.jsx";
import VideosPage from "./pages/VideosPage.jsx";
import CreateVideoPage from "./pages/CreateVideoPage.jsx";
import EditVideoPage from "./pages/EditVideoPage.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/posts/:id" element={<PostPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/create"
              element={
                <RequireAuth>
                  <CreatePostPage />
                </RequireAuth>
              }
            />
            <Route
              path="/edit/:id"
              element={
                <RequireAuth>
                  <EditPostPage />
                </RequireAuth>
              }
            />
            <Route
              path="/manage"
              element={
                <RequireAuth>
                  <ManagePage />
                </RequireAuth>
              }
            />

            <Route path="/courses" element={<CoursesPage />} />
            <Route
              path="/courses/create"
              element={
                <RequireAuth>
                  <CreateCoursePage />
                </RequireAuth>
              }
            />
            <Route
              path="/courses/edit/:id"
              element={
                <RequireAuth>
                  <EditCoursePage />
                </RequireAuth>
              }
            />

            <Route path="/videos" element={<VideosPage />} />
            <Route
              path="/videos/create"
              element={
                <RequireAuth>
                  <CreateVideoPage />
                </RequireAuth>
              }
            />
            <Route
              path="/videos/edit/:id"
              element={
                <RequireAuth>
                  <EditVideoPage />
                </RequireAuth>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
