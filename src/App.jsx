import { useEffect, useState } from 'react'
import './App.css';
import HomePage from './Pages/HomePage';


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

  return (
    <>
      {!loading && <HomePage data1={data} modeMain={mode} setModeMain={setMode}/>}
    </>
  )
}

export default App
