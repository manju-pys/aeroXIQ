import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

const AOG = lazy(() => import("./projects/aog/AOGWrapper"));
const RFQS = lazy(() => import("./projects/rfqs/RFQSWrapper"));

import buttonImage from "../src/assets/aeroxiq.png";
import Home from "./home";

export default function App() {
  return (
    <Router>     
      <div className="min-h-screen bg-slate-950 text-white">
        <main>
          <Routes>          
            <Route
              path="/"
              element={<Home />}
            />

            {/* AOG */}
            <Route
              path="/aog/*"
              element={               
                  <AOG />                
              }
            />

            {/* RFQS */}
            <Route
              path="/rfqs/*"
              element={                
                  <RFQS />                
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
