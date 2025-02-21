import React from 'react';
import ItemCard from './ItemCard';

const List = ({data, continent}) => {
  return (
    <>
        <div className="cont flex flex-wrap w-[100%] h-[auto] justify-center max-md:gap-[30px] gap-[80px] mt-[20px] dark:bg-[#202d36] dark:text-white">
            {data.map((item, index) => (
                <ItemCard item={item} key={index}/>
            ))}
        </div>
    </>
  )
}

export default List;