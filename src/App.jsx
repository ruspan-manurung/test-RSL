import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import "./index.css";

export default function App() {
  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
    </>
  );
}
