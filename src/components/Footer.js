import React from 'react';

function Footer() {
  return (
    <footer
      style={{
        padding: '20px',
        textAlign: 'center',
        backgroundColor: '#1a1a1a',
        color: '#fff'
      }}
    >
      <p>&copy; 2026 ASSOUBOU JEAN</p>
      <p>
        <a
          href="https://github.com/ASSOUBOU-5"
          target="_blank"
          rel="noreferrer"
          style={{ color: '#00bfff', marginRight: '15px' }}
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/jean-assoubou-9223872a2/"
          target="_blank"
          rel="noreferrer"
          style={{ color: '#00bfff' }}
        >
          LinkedIn
        </a>
      </p>
    </footer>
  );
}

export default Footer;

