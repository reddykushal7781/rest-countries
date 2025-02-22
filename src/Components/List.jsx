import React from 'react';
import ItemCard from './ItemCard';
import { useContext } from 'react';

import { ThemeContext } from '../App.jsx';

const List = ({data}) => {

  const {mode} = useContext(ThemeContext);
        
    const ThemeStyles = {
        backgroundColor: mode ? 'white' : '#202d36',
        color: mode ? 'black' : 'white'
    }


  return (
    <>  
        {data.length === 0 ? 
        <div className='flex justify-center items-center h-[500px]'>
          <div className='font-bold text-[40px]'>No Data Availble to be shown
            </div>  
        </div>
         : 
        <div style={ThemeStyles} className="cont flex max-md:flex-col md:flex-wrap w-[100%] h-[auto] max-md:items-center justify-center max-md:gap-[30px] gap-[80px] mt-[70px]">
            {data.map((item, index) => (
                <ItemCard  item={item} key={index}/>
            ))}
        </div>
        } 
    </>
  )
}

export default List;