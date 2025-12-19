import { Routes, Route } from "react-router-dom";
import NavbarStatic from "./components/NavbarStatic";
import Home from "./pages/Home";
import Posts from "./pages/Posts";
import About from "./pages/About";

export default function App() {
  return (
    <>
      <NavbarStatic />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}
