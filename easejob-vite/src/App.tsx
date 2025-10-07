import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Sidebar from "./components/Sidebar";
// import Header from "./components/Header";
import Settings from "./components/SettingsPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex">
        {/* <Sidebar /> */}
        <div className="flex-1 flex flex-col">
          {/* <Header /> */}
          <Routes>
            <Route path="/" element={<Navigate to="/settings" replace />} />
            <Route path="/settings" element={<Settings />} />
            {/* other routes */}
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
