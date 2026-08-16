import React from 'react';
import {createRoot} from 'react-dom/client';
import './styles.css';

function App() {
  return <div>
    <header><div className="brand">Indian</div><nav>Dashboard &nbsp; Management &nbsp; Reports</nav></header>
    <main>
      <div className="eyebrow">JAVA + REACT + MYSQL</div>
      <h1>Student Course Registration Portal</h1>
      <p className="sub">Modern full-stack application built with Java, React and MySQL.</p>
      <div className="cards">
        <div>Primary Records<strong>120</strong></div>
        <div>Active Today<strong>98</strong></div>
        <div>Reports<strong>24</strong></div>
      </div>
      <section><h2>Quick Overview</h2><p>Connect this React interface to the Spring Boot REST APIs and MySQL database.</p></section>
    </main>
    <footer>© 2026 Indian</footer>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
