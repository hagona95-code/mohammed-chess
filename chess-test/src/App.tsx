
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Play from "./pages/Play";
import Puzzles from "./pages/Puzzles";
import Analysis from "./pages/Analysis";
import Account from "./pages/Account";

const tabs = [
  { to: "/", label: "الرئيسية" },
  { to: "/play", label: "لعب" },
  { to: "/puzzles", label: "تمارين" },
  { to: "/analysis", label: "تحليل" },
  { to: "/account", label: "حسابي" },
];

export default function App() {
  return (
    <BrowserRouter>
      <div className="app" dir="rtl">
        <div className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/play" element={<Play />} />
            <Route path="/puzzles" element={<Puzzles />} />
            <Route path="/analysis" element={<Analysis />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </div>
        <nav className="nav">
          {tabs.map((t) => (
            <NavLink key={t.to} to={t.to} end={t.to === "/"}>
              {t.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </BrowserRouter>
  );
}
