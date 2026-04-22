import React from 'react'
import InstructorImage from '../../../assets/Images/Instructor.png'
import HighlightText from './HighlightText'
import CTAButton from './CTAButton'
import { FaArrowRight } from "react-icons/fa6";

function ReviewsSection() {
    return (
        <div className='mx-auto md:pt-10 md:pb-10'>

            {/* Secction 1 */}
            <div className='flex md:flex-row flex-col-reverse justify-around md:items-center 
            w-full md:gap-5 gap-10'>

                {/* Hidden Button */}
                <div className='w-fit block md:hidden'>
                    <CTAButton active={true} linkto={'/signup'}>
                        <div className='flex gap-2 items-center'>
                            Start Teaching Today
                            <FaArrowRight/>
                        </div>
                    </CTAButton>
                </div>

                {/* Instructor Image */}
                <img src={InstructorImage} alt="Instructor-image" 
                    className="md:w-5/12 shadow-[0.4rem_0.4rem_white] md:shadow-[-1rem_-1rem_white]"
                />

                {/* Details */}
                <div className='md:w-5/12 flex flex-col gap-14'>
                    <div className='flex flex-col gap-3'>

                        <p className='text-richblack-5 md:text-4xl text-3xl font-semibold'>
                            Become an <br/>
                            <HighlightText text={" instructor"}/>
                        </p>

                        <p className='text-richblack-300 font-medium'>
                            Instructors from around the world teach millions of students on StudyNotion. We provide the tools and skills to teach what you love.
                        </p>
                    </div>

                    <div className='w-fit md:block hidden'>
                        <CTAButton active={true} linkto={'/signup'}>
                            <div className='flex gap-2 items-center'>
                                Start Teaching Today
                                <FaArrowRight/>
                            </div>
                        </CTAButton>
                    </div>
                </div>

            </div>

            {/* Section 2 */}
            <div>

                {/* Reviews */}
                
            </div>

        </div>
    )
}

export default ReviewsSection