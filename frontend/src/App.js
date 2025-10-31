import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Introduction from "./pages/Introduction";
import Types from "./pages/Types";
import GettingStarted from "./pages/GettingStarted";
import PlantCare from "./pages/PlantCare";
import Benefits from "./pages/Benefits";
import Challenges from "./pages/Challenges";
import SuccessStories from "./pages/SuccessStories";
import Resources from "./pages/Resources";
import Conclusion from "./pages/Conclusion";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/introduction" element={<Introduction />} />
            <Route path="/types" element={<Types />} />
            <Route path="/getting-started" element={<GettingStarted />} />
            <Route path="/plant-care" element={<PlantCare />} />
            <Route path="/benefits" element={<Benefits />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/conclusion" element={<Conclusion />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
