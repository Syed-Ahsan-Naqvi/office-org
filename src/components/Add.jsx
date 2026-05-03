import React from 'react'
import add2 from "../images/add_video.mp4"

export default function Add() {
    return (
        <div className='bg-transparent   flex items-center justify-center text-white w-100% h-100% absolute z-10 pt-10 ' >
            <div className=' w-[80%] h-[80%]' >
                <video width="100%" height="" autoPlay muted >
                    <source src={add2} type="video/mp4" />
                </video>
            </div>
        </div>
    )
}
