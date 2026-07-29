import React from 'react';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Worship from './pages/worship/Worship';
import School from './pages/school/School';
import Org from './pages/org/Org';
import Mission from './pages/mission/Mission';
import Raise from './pages/raise/Raise';
import Gallery from './pages/gallery/Gallery';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './pages/common/Header';
import { useCenterHorizontalScroll } from './hooks/useBrowserZoom';

function App() {
  useCenterHorizontalScroll();

  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/worship" element={<Worship />} />
        <Route path="/org" element={<Org />} />
        <Route path="/school" element={<School />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/raise" element={<Raise />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
