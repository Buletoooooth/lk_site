import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>我们的纪念网站 💑</h1>
      </header>
      <section>
        <h2>情侣照片</h2>
        <img src="https://your-server-ip/images/photo1.jpg" alt="我们在海边" />
      </section>
      <section>
        <h2>纪念日</h2>
        <ul>
          <li>第一次见面：2023年5月20日</li>
          <li>第一次旅行：2023年8月12日</li>
        </ul>
      </section>
      <section>
        <h2>旅游笔记</h2>
        <p>我们在云南的旅程充满了阳光和笑声……</p>
      </section>
    </div>
  );
}

export default App;
