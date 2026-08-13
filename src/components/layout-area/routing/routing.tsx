// Routing.tsx
import { Navigate, Route, Routes } from "react-router-dom"; 
import "./routing.css";
import { Home } from "../../pages/home/home";
import { About } from "../../pages/about/about";
import { Ai } from "../../pages/ai/ai";
import { Reports } from "../../pages/reports/reports";

export function Routing() {
    return (
        <div className="Routing">
            <Routes>
                <Route path="/" element={<Navigate to="/home" />} />
                <Route path="/home" element={<Home />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/ai" element={<Ai />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<Navigate to="/page404" />} />
            </Routes>
        </div>
    );
}