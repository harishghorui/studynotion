import React from 'react'
import CTAButton from './CTAButton'
import { FaArrowRight } from "react-icons/fa6";
import { TypeAnimation } from 'react-type-animation';

function CodeBlocks({position, heading, subheading, ctabtn1, ctabtn2, codeblock, gradient}) {

    const numbers = Array.from({ length: 11 }, (_, i) => i + 1); // Create an array [1, 2, 3, ..., 12]

    return (
        <div className={`flex ${position} md:my-20 pb-10 justify-around items-center lg:gap-32 gap-5`}>

            {/* Left Part */}
            <div className='md:w-[40%] w-full flex flex-col md:gap-8 gap-2'>
                
                {/* Description */}
                <div className='flex flex-col md:gap-4 gap-2'>
                    <div>
                        {heading}
                    </div>

                    <div className='text-richblack-300 font-medium'>
                        {subheading}
                    </div>
                </div>

                {/* Buttons */}
                <div className='flex md:gap-7 gap-2 mt-7'>
                    <CTAButton active={ctabtn1.active} linkto={ctabtn1.linkto}>
                        <div className='flex items-center gap-2'>
                            {ctabtn1.btnText}
                            <FaArrowRight/>
                        </div>
                    </CTAButton>

                    <CTAButton active={ctabtn2.active} linkto={ctabtn2.linkto}>
                        {ctabtn2.btnText}
                    </CTAButton>
                </div>
            </div>

            {/* Right Part */}
            <div className='md:w-[40%] w-full relative flex justify-start py-4 bg-custom-glass-effect
            border border-solid border-1 custom-border-gradient backdrop-blur-2xl font-bold lg:text-base text-sm'>

                {/* Gradient effect */}
                <div className={`absolute md:w-96 md:h-64 w-72 h-52 ${gradient} opacity-20
                md:-top-[30px] -top-2 -left-14 md:-left-[30px] rounded-full blur-2xl`}></div>

                {/* codeblock line numbers */}
                <div className='text-center w-[10%] text-richblack-400 font-inter'>
                    {numbers.map((number) => (
                        <div key={number}>
                            {number}
                        </div>
                    ))}
                </div>

                {/* Type Animation */}
                <div className={`w-[90%] font-mono pr-2`}>
                    <TypeAnimation
                        style={{ whiteSpace: 'pre-line', display: 'block' }}
                        sequence={[codeblock, 5000, '']}
                        repeat={Infinity}
                        omitDeletionAnimation={true}
                    />
                </div>
                
            </div>

        </div>
    )
}

export default CodeBlocks