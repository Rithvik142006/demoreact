import React from 'react';
import './App.css';
import HeaderElement from './component/Header';
import FooterElement from './component/Footer';
import SidebarElement from './component/Sidebar';
import MainElement from './component/Main';

function App() {
  return (
    <div className="App">
      <HeaderElement />
      <div className='main-content'>
        <SidebarElement />
        <MainElement />
      </div>
      <FooterElement />
    </div>
  );
};
export default App;
