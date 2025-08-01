
import { useState } from 'react'
import './App.css'
import React from "react";
import { BrowserRouter as Router ,Routes, Route, HashRouter } from "react-router-dom";
import Abot from './components/Abot';
import Chita from './components/Chita';
import Produ from './components/Produ';
import Ho from './components/Ho';
import Contact from './components/Contact';


import Signin from './components/Signin';


function App() {
    const [count, setCount] = useState(0)

  return (
     <div style={{ backgroundColor: ' white'}}>
              <HashRouter>
      <Routes>
       <Route path="/" element={<Ho/>} />
        <Route path="/Signin" element={<Signin/>} />
        <Route path="/Chita" element={<Chita/>} />

        <Route path="/Produ" element={<Produ />} />

        <Route path="/Contact" element={<Contact />} />
        <Route path="/Abot" element={<Abot/>} />

      </Routes>
    </HashRouter>
    </div>
  );
}

export default App;