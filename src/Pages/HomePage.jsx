import React, { useEffect, useRef, useState } from 'react';
import Header from '../Components/Header';
import Navbar from '../Components/Navbar';
import List from '../Components/List';

const HomePage = ({data1}) => {

    const [data, setData] = useState(data1);
    const [mode, setMode] = useState(true);
    const [continent, setContinent] = useState(null);
    const [text, setText] = useState(null);
    const [loading, setLoading] = useState(false);

    function handleMode(){
        setMode(prev => !prev);
        document.body.classList.toggle("dark");
    }

    useEffect(() => {
      setLoading(true);

      let copyData = [...data1];


      if(continent){

          copyData = copyData.filter((ob) => {
            return ob["region"] === continent
          })

      }

      if(text){

        copyData = copyData.filter((ob) => {
          return ob["name"]["common"].toLowerCase().includes(text.toLowerCase())
        })

      }

      setData(copyData);
      setLoading(false);
      
    }, [continent, text])


  return (
    <div className='dark:bg-[#202d36] dark:text-white min-h-screen'>
        <Header handleMode={handleMode} mode={mode}/>
        {!loading && <Navbar selectContinent={setContinent} setText={setText}/>}
        {!loading && <List data={data} continent={continent} />}
    </div>
    
  )
}

export default HomePage