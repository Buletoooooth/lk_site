import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import logo from './logo.svg';
import placeholderImage from './images/lovers.jpg';
import AlbumList from './pages/AlbumList';
import AlbumDetail from './pages/AlbumDetail';

function App() {
  const [daysTogether, setDaysTogether] = useState(0);

  useEffect(() => {
    const startDate = new Date('2025-01-27');
    const currentDate = new Date();
    const timeDiff = currentDate.getTime() - startDate.getTime();
    const days = Math.floor(timeDiff / (1000 * 3600 * 24));
    setDaysTogether(days);
  }, []);

  return (
    <BrowserRouter>
      <div className="App">
        <header>
          <h1>凯凯和念念的网站 💑</h1>
          <nav style={{ marginTop: 8 }}>
            <Link to="/" style={{ marginRight: 12 }}>首页</Link>
          </nav>
        </header>
        <Routes>
          <Route path="/" element={(
            <>
              <section>
                <img src={placeholderImage} alt="" className="couple-photo" />
              </section>
              <section>
                <h2>在一起的时间</h2>
                <p>凯凯 ❤️ 念念</p>
                <p>在一起的日期：2025年1月27日</p>
                <p>已经在一起：{daysTogether}天</p>
              </section>
              <AlbumList />
            </>
          )} />
          <Route path="/album/:id" element={<AlbumDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
