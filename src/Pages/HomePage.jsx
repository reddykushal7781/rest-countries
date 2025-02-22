import React, { useEffect, useState, useContext } from 'react';
import Header from '../Components/Header';
import Navbar from '../Components/Navbar';
import List from '../Components/List';

import { ThemeContext } from '../App.jsx';

const HomePage = ({data1}) => {

    const {mode, toggleMode} = useContext(ThemeContext);

    const ThemeStyles = {
      backgroundColor: mode ? 'white' : '#202d36',
      color: mode ? 'black' : 'white'
    }


    const [data, setData] = useState(data1);
    const [continent, setContinent] = useState(null);
    const [subRegion, setSubregion] = useState(null);
    const [subRegionsList, setSubRegionsList] = useState(null);
    const [order, setOrder] = useState(null);
    const [areaOrder, setAreaOrder] = useState(null);
    const [text, setText] = useState(null);
    const [loading, setLoading] = useState(true);

    function handleMode(){
        toggleMode();
    }

    useEffect(() => {
      console.log("In the home page")
      setLoading(true);

      let copyData = [...data1];

      let ans = new Set();

      copyData = copyData.reduce((acc, ob) => {
        if(ob["subregion"]){
          ans.add(ob["subregion"]);
        }
        return ob;
      }, []);

      setSubRegionsList(ans);
      setLoading(false);

    }, [])

    useEffect(() => {
      setLoading(true);

      let copyData = [...data1];


      if(continent){

          copyData = copyData.filter((ob) => {

            return ob["region"] === continent;
            
          })

          let ans = new Set();

          copyData = copyData.reduce((acc, ob) => {
            if(ob["subregion"]){
              ans.add(ob["subregion"]);
            }
            acc.push(ob);
            return acc;
          }, []);

          setSubRegionsList(ans);
      }

      if(subRegion){

          copyData = copyData.filter((ob) => {
            return ob["subregion"] === subRegion
          })

      }

      if(text){

          copyData = copyData.filter((ob) => {
            return ob["name"]["common"].toLowerCase().includes(text.toLowerCase())
          })

      }

      if(order !== null){

        if(order){
          copyData.sort((a,b) => a["population"] - b["population"]);
        }
        else{
          copyData.sort((a,b) => b["population"] - a["population"]);
        }
        
      }

      if(areaOrder !== null){

        if(areaOrder){
          copyData.sort((a,b) => parseFloat(a["area"]) - parseFloat(b["area"]));
        }
        else{
          copyData.sort((a,b) => parseFloat(b["area"]) - parseFloat(a["area"]));
        }

      }

      setData(copyData);
      setLoading(false);
      
    }, [continent, text, subRegion, order, areaOrder])


  return (
    <div 
    style={ThemeStyles}
    className=
    'min-h-screen'>
        <Header/>
        {!loading && <Navbar selectContinent={setContinent} selectSubRegion={setSubregion} setOrder={setOrder} setAreaOrder={setAreaOrder}  setText={setText} subRegionsList={subRegionsList} />}
        {!loading && <List data={data} />}
    </div>
    
  )
}

export default HomePage