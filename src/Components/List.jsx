import React from 'react';
import ItemCard from './ItemCard';

const List = ({data}) => {
  return (
    <>  
        {data.length === 0 ? 
        <div className='flex justify-center items-center h-[500px]'>
          <div className='font-bold text-[40px]'>No Data Availble to be shown
            </div>  
        </div>
         : 
        <div className="cont flex flex-wrap w-[100%] h-[auto] justify-center max-md:gap-[30px] gap-[80px] mt-[20px] dark:bg-[#202d36] dark:text-white">
            {data.map((item, index) => (
                <ItemCard item={item} key={index}/>
            ))}
        </div>
        } 
    </>
  )
}

export default List;