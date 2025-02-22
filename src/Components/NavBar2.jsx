import React from 'react';
import { useContext } from 'react';

import { ThemeContext } from '../App.jsx';
import { Link } from 'react-router-dom';

const NavBar2 = () => {

    const {mode, toggleMode} = useContext(ThemeContext);

    const ThemeStyles = {
        backgroundColor: mode ? 'white' : '#202d36',
        color: mode ? 'black' : 'white'
    }
    
    const ThemeStyles2 = {
        backgroundColor: mode ? 'white' : '#2b3743',
        color: mode ? 'black' : 'white'
    }

  return (
    <>
        <div style={ThemeStyles} className="nevbar h-[100px] flex items-center">
            <Link to={'/'}>
                <button style={ThemeStyles2} className="back w-[100px] h-[30px] ml-[50px] rounded-md shadow-[1px_1px_10px_rgba(0,0,0,0.3)] shadow-[-1px_-1px_10px_rgba(0,0,0,0.3)]">
                {`<-`} Back
                </button>
            </Link>
            
        </div>
    </>
  )
}

export default NavBar2