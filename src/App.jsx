import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Archive from "./pages/Archive";
import Trash from "./pages/Trash";

export default function App() {
  const link = "px-4 py-2 rounded hover:bg-gray-200";
  return (
    <BrowserRouter>
      <nav className="flex gap-4 p-4 bg-white shadow sticky top-0 z-10">
        <NavLink to="/" className={link}>Notes</NavLink>
        <NavLink to="/archive" className={link}>Archive</NavLink>
        <NavLink to="/trash" className={link}>Trash</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/archive" element={<Archive />} />
        <Route path="/trash" element={<Trash />} />
      </Routes>
    </BrowserRouter>
  );
}
