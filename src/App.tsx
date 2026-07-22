import React from 'react';
import logo from './logo.svg';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Worship from './pages/worship/Worship';
import School from './pages/school/School';
import Org from './pages/org/Org';
import Mission from './pages/mission/Mission';
import Raise from './pages/raise/Raise';
import Gallery from './pages/gallery/Gallery';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Header from './pages/common/Header';
import Visual from './pages/home/sections/Visual';





function App() {
  return (
    
    <BrowserRouter>
      {/* 상단 네비게이션바 (선택사항) */}
      <Header></Header>

      {/* URL 주소에 따라 화면을 갈아끼워주는 영역 */}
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
