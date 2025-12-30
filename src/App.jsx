import { BrowserRouter, Routes, Route } from "react-router-dom";
import Intro from "./pages/Intro";
import Home from "./pages/Home";
import FacilitiesPage from './Components/facilities';
import Navbar from './Components/Navbar';
import About from './Components/About';
import GalleryPage from './Components/gallery';
import ContactUsPage from './Components/Contact'

function App() {
  return (
    <BrowserRouter>
     <Navbar />
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/home" element={<Home />} />
        <Route path="/facilities" element={<FacilitiesPage/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/gallery" element={<GalleryPage/>} />
        <Route path="/contact" element={<ContactUsPage/>} />

      </Routes>
    </BrowserRouter>
    
  );
}

export default App;





