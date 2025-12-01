import { Routes, Route } from "react-router-dom";
import './App.css'
import NavBar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import TodosPage from "./pages/TodosPage";
import PostsPage from "./pages/PostsPage";
import PerformancePage from "./pages/PerformancePage";
function App() {
  

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/todos" element={<TodosPage />} />
        <Route path="/posts" element={<PostsPage />} />
        <Route path="/performance" element={<PerformancePage />} />
      </Routes>
    </>
  )
}

export default App
