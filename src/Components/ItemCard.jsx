import React from 'react';
import { ThemeContext } from '../App.jsx';
import { useContext } from 'react';
import { Link } from 'react-router-dom';

const ItemCard = ({item}) => {

    const {mode, getSinglePage} = useContext(ThemeContext);
          
      const ThemeStyles = {
          backgroundColor: mode ? 'white' : '#2b3743',
          color: mode ? 'black' : 'white'
      }


  return (
    <>  
      <Link to={`country/${item["ccn3"]}`}>
        <div style={ThemeStyles} className="item hover:cursor-pointer w-[370px] min-h-[400px] shadow-[1px_1px_10px_rgba(0,0,0,0.3)] shadow-[-1px_-1px_10px_rgba(0,0,0,0.3)] rounded-md overflow-hidden">
            <img src={item["flags"]["png"]} alt="" className='w-[100%] h-[200px]'/>
            <div className="details flex flex-col ml-[30px] mt-[30px]">
                <div className="name font-bold text-[20px]">{item["name"]["common"]}</div>
                <div className="c2 mt-[20px]">
                    <div className="population"><span className='font-bold'>Population:</span>{item["population"]}</div>
                    <div className="region"><span className='font-bold'>Region:</span>{item["region"]}</div>
                    <div className="capital"><span className='font-bold'>Capital:</span>{item["capital"]}</div>
                </div>
                  
            </div>
        </div>
      </Link>
        
    </>
  )
}

export default ItemCard