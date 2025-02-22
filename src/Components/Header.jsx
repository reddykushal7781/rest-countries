import React, { useState, useContext } from 'react';
import { IoMoonOutline } from "react-icons/io5";

import { ThemeContext } from '../App.jsx';

// dark:bg-[#2b3743] dark:text-white

const Header = () => {

    const {mode, toggleMode} = useContext(ThemeContext);
    
    const ThemeStyles = {
        backgroundColor: mode ? 'white' : '#2b3743',
        color: mode ? 'black' : 'white'
    }

  return (
    <>
        <div style={ThemeStyles} className={`head h-[100px] flex justify-between px-[20px] items-center shadow-[0px_1px_10px_rgba(0,0,0,0.3)]`}>
            <div className="text font-bold text-[20px]">
                Where in the world?
            </div>
            <div className="mode cursor-pointer">
                <button onClick={() => toggleMode()}>
                    <div className='flex gap-[7px]'>
                        <IoMoonOutline/> 
                        <div className='translate-y-[-12%]'>{mode ? 'Dark Mode' : 'Light Mode'}</div>
                    </div>
                </button>
            </div>
        </div>
    </>
  )
}

export default Header