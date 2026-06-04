import { Routes, Route, Link } from "react-router-dom";
import { Home, Events, Products, Contact, Error404 } from "./pages";

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <nav className="app-nav">
          <Link to="/" className="app-link">
            Home
          </Link>
          <Link to="/events" className="app-link">
            Events
          </Link>
          <Link to="/products" className="app-link">
            Products
          </Link>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Error404 />} />
        </Routes>
      </main>
    </div>
  );
}
