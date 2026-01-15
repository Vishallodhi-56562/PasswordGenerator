import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PasswordGenerator from "./components/PasswordGenerator";
import HistoryPage from "./components/pages/HistoryPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PasswordGenerator />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
