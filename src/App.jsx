import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Home from "./pages/home/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signin from "./pages/signin/Signin";

function App() {
  return (
    <Router>
      <div className="app">
      <Navbar />
        
      <main className="main-content">
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<Signin/>}></Route>
        </Routes>
     
      </main>

      <Footer />
    </div>
    </Router>
  );
}

export default App;