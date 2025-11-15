import React from 'react';
import './App.css';
import ChatBox from './Components/ChatBox';

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0f0f0f',
      margin: 0,
      padding: 0,
      width: '100%',
      height: '100%'
    }}>
      <ChatBox />
    </div>
  );
}

export default App;
