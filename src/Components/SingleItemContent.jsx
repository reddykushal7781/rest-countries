import React, { useState } from 'react';
import { useContext } from 'react';

import { ThemeContext } from '../App.jsx';
import { Link } from 'react-router-dom';

const SingleItemContent = ({item, borderCountries}) => {
    // console.log("Hello")
    // const [item, setItem] = useState(item1);
    const {mode, toggleMode} = useContext(ThemeContext);
    
    const ThemeStyles = {
        backgroundColor: mode ? 'white' : '#202d36',
        color: mode ? 'black' : 'white'
    }
    // console.log(item)

    return (
        <>
            <div className="cont flex max-md:flex-col md:gap-[100px] items-center md: justify-center md:mx-[100px] mt-[50px]">

                <div className="imf_cont md:flex-1 flex justify-center">
                    <img className='w-[80%] h-[400px] md:w-[600px] md:h-[400px] shadow-[1px_1px_10px_rgba(0,0,0,0.3)] shadow-[-1px_-1px_10px_rgba(0,0,0,0.3)]' src={item["flags"]["png"]} alt="" />

                </div>


                <div className="details w-[80%] flex-1 ">
                    <div className="name text-[30px] mt-[50px] font-bold">{item["name"]["common"]}</div>

                    <div className='md:flex justify-betwee mb-[50px] gap-[200px]'>
                        <div className="c1 mt-[30px] flex flex-col gap-[10px]">
                            <div className="native"><span className='font-bold'>Native Name:{` `}</span>{Object.values(item["name"]["nativeName"])[0]["common"]}</div>
                            <div className="popu"><span className='font-bold'>Population:{` `}</span>{item["population"]}</div>
                            <div className="reg"><span className='font-bold'>Region:{` `}</span>{item["region"]}</div>
                            <div className="subreg"><span className='font-bold'>Sub Region:{` `}</span>{item["subregion"]}</div>
                            <div className="capita"><span className='font-bold'>Capital:{` `}</span>{item["capital"]}</div>
                        </div>

                        <div className="c2 mt-[30px] flex flex-col gap-[10px] ">
                            <div className="tld"><span className='font-bold'>Top Level Domain:{` `}</span>{item["tld"]}</div>
                            <div className="curr"><span className='font-bold'>Currencies:{` `}</span>{Object.values(item["currencies"])[0]["name"]}</div>
                            <div className="langua"><span className='font-bold'>Languages:{` `}</span>{
                                Object.values(item["languages"]).map((val, index) => (
                                    <span key={index}>val</span>
                                ))
                            },</div>
                        </div>

                    </div>

                   

                    {item["borders"] && <div className="c3 flex flex-col gap-[20px] mb-[50px] md:flex-row">
                        <div className='font-bold min-w-[140px]'>Border Countries:</div>
                        <div className="c4 flex flex-wrap h-auto gap-[20px]">
                            {borderCountries?.map((val, index) => (
                                <Link to={`/country/${val["ccn3"]}`} key={index}>
                                    <div key={index} className='w-[70px] h-[30px] flex justify-center items-center rounded-md shadow-[1px_1px_10px_rgba(0,0,0,0.3)] shadow-[-1px_-1px_10px_rgba(0,0,0,0.3)]'>{val["cca3"]}</div>
                                </Link>
                            ))}
                        </div>
                    </div>}

                </div>
            </div>
        </>
    )
}

export default SingleItemContent;