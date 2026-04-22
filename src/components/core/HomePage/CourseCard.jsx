import React from 'react'
import { HiMiniUsers } from "react-icons/hi2";
import { MdAccountTree } from "react-icons/md";

function CourseCard({heading, description, level, lessionNumber, currentCard, setCurrentCard}) {
    return (
        <div 
            onClick={() => setCurrentCard(heading)}
            className={`lg:w-1/3 lg:h-64 sm:w-80 sm:h-64 h-64 flex flex-col justify-between 
            ${currentCard === heading ? 
            "bg-white shadow-custom-yellow" : "bg-richblack-800"}`}
        >

            {/* About */}
            <div className='p-5 flex flex-col gap-1'>
                {/* Heading */}
                <p className={`font-semibold text-xl
                    ${currentCard === heading ? "text-richblack-900" : "text-richblack-25"}`}
                >
                    {heading}
                </p>

                {/* Description */}
                <p className={`${currentCard === heading ? 
                    "text-richblack-500" : "text-richblack-400" }`}
                >
                    {description}
                </p>
            </div>

            {/* Difficulty details */}
            <div className={`flex justify-between items-center border-t-2 border-dashed h-[15%] lg:h-[20%] px-5
                ${currentCard === heading ? "text-blue-500 border-richblack-50" : 
                "text-richblack-300 border-richblack-600" }`}
            >
                <div className='flex items-center gap-2'>
                    <HiMiniUsers />
                    <p>
                        {level}
                    </p>
                </div>

                <div className='flex items-center gap-2'>
                    <MdAccountTree />
                    <p>
                        {lessionNumber} Lessons
                    </p>
                </div>
            </div>
        </div>
    )
}

export default CourseCard