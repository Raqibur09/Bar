import React, { useEffect, useRef, useState } from 'react'
import Container from './Container'
import { FaBars } from 'react-icons/fa'
import { FcSearch } from 'react-icons/fc'
import { LuUserCog } from 'react-icons/lu'
import { IoIosArrowDropdownCircle } from 'react-icons/io'
import { BsCartCheck } from 'react-icons/bs'
import Img from "../assets/Image.png"

const Bottom = () => {
    let [category, setCategory] =useState(false);
    let [accShow, setaccShow] =useState(false);
    let [catShow, setcatShow] =useState(false);
    let cateRef = useRef();
    let accRef = useRef();
    let catRef = useRef();

    useEffect(()=>{
        document.addEventListener("click",(e)=>{
        if(cateRef.current.contains(e.target)){
            setCategory(!category)
        }else{
            setCategory(false)
        }
        if(accRef.current.contains(e.target)){
           setaccShow(!accShow)
        }else{
            setaccShow(false)
        }
        if(catRef.current.contains(e.target)){
           setcatShow(!catShow)
        }else{
            setcatShow(false)
        }
    })

    },[category, accShow, catShow])

    return (
        <div className="bg-[magenta] py-4">
            <Container>
                <div className="">
                    <div className="flex">
                        <div className="w-1/4 flex items-center relative" ref={cateRef}>
                            <FaBars />
                            <h4 className='pl-2'>Shop By Category</h4>
                        </div>

                        {category &&
                        <div className=" absolute py-3 top-[140px] left-20 z-[2] bg-black text-[rgba(255,255,255,0.7)] w-[300px]" >
                            <ul className='pl-3'>
                                <li className='py-3 hover:pl-5 duration-300 ease-in-out hover:text-white'><a href="#">Accesories</a></li>
                                <li className='py-3 hover:pl-5 duration-300 ease-in-out hover:text-white'><a href="#">Furniture</a></li>
                                <li className='py-3 hover:pl-5 duration-300 ease-in-out hover:text-white'><a href="#">Electronics</a></li>
                                <li className='py-3 hover:pl-5 duration-300 ease-in-out hover:text-white'><a href="#">Bags</a></li>
                                <li className='py-3 hover:pl-5 duration-300 ease-in-out hover:text-white'><a href="#">Home Appliance</a></li>
                            </ul>
                        </div>
                        }

                        <div className="w-2/4 relative">
                        <div className=" ">

                            <input className='bg-white text-[20px] font-bold w-full py- pl-5 py-3' type="search" placeholder='Search.........' />
                            <FcSearch className=' absolute top-[50%] translate-[-50%] mr-5 text-[20px] right-0 ' />
                        </div>

                       
                        </div>

                        <div className="w-1/4 justify-end flex text-[20px] gap-x-8 items-center relative">
                            <div className="flex gap-x-3" ref={accRef}>
                                <LuUserCog />
                                <IoIosArrowDropdownCircle />
                            </div>

                            {accShow &&
                             <div className=" absolute top-[70px] text-center left-[150px] z-[2] bg-black w-[200px] text-[rgba(255,255,255,0.71)]">
                            <ul>
                                <li className='hover:bg-white hover:text-black'><a href="#">My Account</a></li>
                                <li className='hover:bg-white hover:text-black'><a href="#">Log Out</a></li>
                            </ul>
                        </div>
                        }

                            <div className=" relative" ref={catRef}>
                                <BsCartCheck />
                            </div>

                            {catShow &&
                            <div className="">

                                <div className="flex absolute top-[70px] left-[100px] z-[2] bg-[#F5F5F3] w-[280px] h-[50%] pl-2 pt-2">
                                    <div className="">
                                        <img src={Img} alt="" />
                                    </div>
                                    <div className=" font-bold pl-3 pt-3 text-[14px] ">
                                        <p>Black Smart Watch</p>
                                        <p className='pt-3'>$44.00</p>
                                 <div className=" absolute top-[100px] left-0   bg-[#FFFFFF] w-[280px] pl-2 pt-2 ">
                                        <div className="bg-[#FFFFFF] h-[50%]">
                                        <h4 className=' bg-[#FFFFFF] '>Subtotal: $44.00</h4>
                                        <button className=' hover:bg-black hover:text-white border 2 mb-2  py-[10px] px-[20px] border-black mt-3'>View cart</button>
                                        <button className=' hover:bg-black hover:text-white border 2 mb-2  py-[10px] px-[20px] border-black mt-3 ml-3'>Checkout</button>
                                        </div>
                                    </div>
                                    </div>
                                    
                                   
                                </div>
                            </div>
                            }
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Bottom
