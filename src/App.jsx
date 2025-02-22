import { useEffect, useState } from 'react'
import './App.css';
import HomePage from './Pages/HomePage';
import SinglePage from './Pages/SinglePage.jsx';
import React from 'react';

import {BrowserRouter, Routes, Route} from 'react-router-dom'


export const ThemeContext = React.createContext();


function App() {

  const [data, setData] = useState(null);
  const [mode, setMode] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getData() {
      let file = await fetch('https://restcountries.com/v3.1/all')
      let content = await file.json();
      setData(content);
      setLoading(false);
    }

    getData();

    
  }, [])

  function toggleMode(){
    setMode((prev) => !prev);
  }


  return (
    <>
    <ThemeContext.Provider value={{mode, toggleMode}} >
      <BrowserRouter>
        <Routes>
        
          <Route path='/' element={!loading && <HomePage data1={data} />}/>
          <Route path='/country/:id' element={!loading && <SinglePage data={data}/>}/>
       
        </Routes>
      </BrowserRouter>
    </ThemeContext.Provider>      
      
    </>
  )
}

export default App
