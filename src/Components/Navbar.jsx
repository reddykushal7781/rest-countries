import React, { useEffect, useState } from 'react'

const Navbar = ({selectContinent, selectSubRegion, setText, setOrder, setAreaOrder, subRegionsList, mode}) => {

  const [curAreaPointer, setCurAreaPointer] = useState('');
  const [curPopulationPointer, setCurPopulationPointer] = useState('');

  function handleChange(e){
    selectContinent(e.target.value);
  }

  function handleChange2(e){
    selectSubRegion(e.target.value);
  }

  function handleInputChange(e){
    if(e.target.value){
      setText(e.target.value);
    }
  }

  function handleChange3(e){
    let val = e.target.value == 'ascend' ? true : false;
    setOrder(val);
    setAreaOrder(null);
    setCurAreaPointer('');
    setCurPopulationPointer(e.target.value);
  }

  function handleChange4(e){
    let val = e.target.value == 'ascend' ? true : false;
    setAreaOrder(val);
    setOrder(null);
    setCurPopulationPointer('');
    setCurAreaPointer(e.target.value);
  }

  return (
    <>
        <div className={`nav mt-[30px] flex max-md:flex-col md:justify-between md:px-[60px] items-center dark:bg-[#202d36] dark:text-white gap-[20px]`}>

            <div className="input flex max-md:w-[80%] h-[50px] dark:bg-[#2b3743] dark:text-white shadow-[1px_1px_10px_rgba(0,0,0,0.3)] shadow-[-1px_-1px_10px_rgba(0,0,0,0.3)] gap-[20px] relative">
              <span className='self-center absolute left-[15px]'>{'🔍    '}</span>
              <input onChange={(e) => handleInputChange(e)} type="text" className='pl-[80px] md:w-[550px] h-[50px] dark:bg-[#2b3743] dark:text-white' placeholder={`Search for a country`} />

            </div>

            <div className="select self-start ml-[40px] ">
                <select value={curAreaPointer} onChange={(e) => handleChange4(e)} name="countries" className={`${mode ? '' : 'custom-select'} w-[200px] h-[40px] bg-white dark:bg-[#2b3743] dark:text-white rounded-md shadow-[1px_1px_10px_rgba(0,0,0,0.3)] shadow-[-1px_-1px_10px_rgba(0,0,0,0.3)]`} >
                    <option value="" disabled hidden>Area Sorting Order</option>
                    <option value='ascend'>Ascending</option>
                    <option value="decend">Descending</option>
                </select>
            </div>

            <div className="select self-start ml-[40px] ">
                <select value={curPopulationPointer} onChange={(e) => handleChange3(e)} name="countries" className={`${mode ? '' : 'custom-select'} w-[200px] h-[40px] bg-white dark:bg-[#2b3743] dark:text-white rounded-md shadow-[1px_1px_10px_rgba(0,0,0,0.3)] shadow-[-1px_-1px_10px_rgba(0,0,0,0.3)]`} >
                    <option value="" disabled hidden>Population Sorting Order</option>
                    <option value='ascend'>Ascending</option>
                    <option value="decend">Descending</option>
                </select>
            </div>


            <div className="select self-start ml-[40px] ">
                <select onChange={(e) => handleChange2(e)} name="countries" className={`${mode ? '' : 'custom-select'} w-[200px] h-[40px] bg-white dark:bg-[#2b3743] dark:text-white rounded-md shadow-[1px_1px_10px_rgba(0,0,0,0.3)] shadow-[-1px_-1px_10px_rgba(0,0,0,0.3)]`} defaultValue=''>
                    <option value="" disabled hidden>Filter by SubRegion</option>
                    {Array.from(subRegionsList).map((element, index) => {
                      return <option value={element} key={index}>{element}</option>
                    })}

                </select>
            </div>


            <div className="select self-start ml-[40px] ">
                <select onChange={(e) => handleChange(e)} name="countries" className={`${mode ? '' : 'custom-select'} w-[150px] h-[40px] bg-white dark:bg-[#2b3743] dark:text-white rounded-md shadow-[1px_1px_10px_rgba(0,0,0,0.3)] shadow-[-1px_-1px_10px_rgba(0,0,0,0.3)]`} defaultValue=''>
                    <option value="" disabled hidden>Filter by Region</option>
                    <option value="Africa">Africa</option>
                    <option value="Americas">America</option>
                    <option value="Asia">Asia</option>
                    <option value="Antarctic">Antarctica</option>
                    <option value="Europe">Europe</option>
                    <option value="Oceania" className='rounded-md'>Oceania</option>

                </select>
            </div>

            
        </div>
    </>
  )
}

export default Navbar