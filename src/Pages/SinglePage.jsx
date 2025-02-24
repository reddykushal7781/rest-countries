import React from 'react';
import Header from '../Components/Header';
import NavBar2 from '../Components/NavBar2';
import SingleItemContent from '../Components/SingleItemContent';
import { useContext } from 'react';

import { ThemeContext } from '../App.jsx';
import { useParams } from 'react-router-dom';

const SinglePage = ({data}) => {
    console.log("Here SinglePage")
    const {mode, toggleMode} = useContext(ThemeContext);
    const params = useParams();

    let item = data.filter((ob) => {
        return ob["ccn3"] == params.id;
    });
    let borders = item[0]["borders"];
    let borderCountries = null;
    if(borders != undefined && borders.length != 0){
        borderCountries = data.filter((ob) => {
            if(borders.includes(ob["cca3"])){
                return ob["name"]["common"];
            }
        })
    }
        
    const ThemeStyles = {
        backgroundColor: mode ? 'white' : '#202d36',
        color: mode ? 'black' : 'white'
    }

    return (
        <>
            <div style={ThemeStyles} className='min-h-screen'>
                <Header/>
                <NavBar2/>
                <SingleItemContent item={item[0]} borderCountries={borderCountries}/>
            </div>
            
        </>
    )
}

export default SinglePage