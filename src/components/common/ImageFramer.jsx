import React from 'react'

function ImageFramer({image, bgColor, position}) {
    return (
        <div className='relative z-10'>
            <img src={image} alt="" />

            <div className={`absolute h-full w-full ${bgColor} ${position} -z-10`}></div>
        </div>
    )
}

export default ImageFramer