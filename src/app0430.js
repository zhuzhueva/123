import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Library from "./pages/Library";
import Player from "./pages/Player";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* 所有頁面都包裹在 MainLayout 下，這樣側邊欄會一直存在 */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/library" element={<Library />} />
          <Route path="/player" element={<Player />} />
        </Route>
      </Routes>
    </Router>
  );
}