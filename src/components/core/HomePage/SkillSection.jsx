import React from 'react'
import HighlightText from './HighlightText'
import CTAButton from './CTAButton'
import Logo1 from '../../../assets/TimeLineLogo/Logo1.svg'
import Logo2 from '../../../assets/TimeLineLogo/Logo2.svg'
import Logo3 from '../../../assets/TimeLineLogo/Logo3.svg'
import Logo4 from '../../../assets/TimeLineLogo/Logo4.svg'
import TimelineImg from '../../../assets/Images/TimelineImage.png'
import ImageFramer from '../../common/ImageFramer'
import Divider from '../../common/Divider'
import StickyNotes1 from '../../../assets/Images/Know_your_progress.png'
import StickyNotes2 from '../../../assets/Images/Compare_with_others.png'
import StickyNotes3 from '../../../assets/Images/Plan_your_lessons.png'
import { FaArrowRight } from 'react-icons/fa6'


const timelines = [
    {
        logo: Logo1,
        heading: "Leadership",
        description: "Fully committed to the success company"
    },
    {
        logo: Logo2,
        heading: "Responsibility",
        description: "Students will always be our top priority"
    },
    {
        logo: Logo3,
        heading: "Flexibility",
        description: "The ability to switch is an important skills"
    },
    {
        logo: Logo4,
        heading: "Solve the problem",
        description: "Code your way to a solution"
    }
]

function SkillSection() {
  return (
    <div className='mx-auto pb-10'>

        {/* Section 1 */}
        <div className='w-full bg-custom-bg-skills lg:pb-32 pb-10 pt-32'>

            <div className='w-11/12 mx-auto flex justify-center sm:gap-5 gap-2 lg:mt-0 mt-10'>
                <div>
                    <CTAButton active={true} linkto={"/signup"}>
                        <div className='flex items-center justify-end gap-2'>
                            Explore Full Category
                            <FaArrowRight/>
                        </div>
                    </CTAButton>
                </div>
                
                <div>
                    <CTAButton active={false} children={"Learn More"} linkto={"/signup"} />
                </div>
            </div>
        </div>

        {/* Section 2 */}
        <div className='lg:max-w-maxContent w-11/12 mx-auto flex lg:flex-row flex-col
        lg:gap-5 gap-2 justify-between pt-5 lg:pt-16'>
        
            <p className='md:text-4xl text-3xl font-semibold text-richblack-900'>
                Get the skills you need for a
                <HighlightText text={" job that is in demand."}/>
            </p>

            <div className='flex flex-col gap-8'>
                <p className='font-medium text-richblack-700'>
                    The modern StudyNotion is the dictates its own terms. Today, to be a competitive specialist requires more than professional skills.
                </p>

                <div className='w-fit'>
                    <CTAButton active={true} children={"Learn More"} linkto={'/signup'}/>
                </div>
            </div>
        </div>

        {/* Section 3 */}
        <div className='lg:max-w-maxContent w-11/12 mx-auto mt-14 mb-20'>
            <div className='mx-auto flex lg:flex-row flex-col justify-between items-center lg:gap-0 gap-10'>
                
                {/* Left part */}
                <div>
                    {
                        timelines.map( (timeline, index) => (
                            <div key={index} className='flex md:px-5 md:py-2 gap-5 md:mb-0 mb-1'>

                                {/* Logo */}
                                <div className='flex flex-col items-center md:gap-3 gap-1'>
                                    <div className='w-14 h-14 rounded-full bg-white flex justify-center items-center
                                    shadow-custom-timeline'>
                                        <img src={timeline.logo} alt="timeline-logo"/>
                                    </div>

                                    {
                                        index >= timelines.length-1 ? "" :
                                        <div className='border border-dashed border-richblack-100 h-10 w-[1px]'></div>
                                    }

                                </div>

                                {/* Description */}
                                <div className='flex flex-col'>
                                    <p className='text-richblack-800 font-semibold text-lg'>
                                        {timeline.heading}
                                    </p>

                                    <p className='text-richblack-700'>
                                        {timeline.description}
                                    </p>
                                </div>
                            </div>
                        ))
                    }
                </div>

                {/* Right part */}
                <div className='relative'>

                    {/* Image */}
                    <div className='mx-5'>
                        <ImageFramer image={TimelineImg} bgColor={"bg-white"} position={"top-5 left-5"}/>
                    </div>

                    {/* BG Gradient */}
                    <div className=' absolute w-full h-1/2 rounded-full bg-custom-timeline blur-3xl
                    top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'></div>

                    {/* Card */}
                    <div className='absolute flex md:flex-row flex-col items-center justify-around z-10 md:w-3/4 w-4/6 left-1/2 transform 
                    -translate-x-1/2 -translate-y-1/2 bg-caribbeangreen-700 md:p-10 py-2 md:gap-0 gap-2'>

                        <div className='flex items-center gap-5'>
                            <p className='text-white font-bold md:text-4xl text-3xl'>
                                10
                            </p>
                            <p className='text-caribbeangreen-300 font-medium text-sm'>
                                YEARS <br/> EXPERIENCES
                            </p>
                        </div>

                        <Divider height={'md:h-10 h-[1px]'} width={'md:w-[1px] w-4/5'} color={'bg-caribbeangreen-500'}/>

                        <div className='flex items-center gap-5 -translate-x-1'>
                            <p className='text-white font-bold md:text-4xl text-3xl'>
                                250
                            </p>
                            <p className='text-caribbeangreen-300 font-medium text-sm'>
                                TYPES OF <br/> COURSES
                            </p>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>

        {/* Section 4 */}
        <div className='flex flex-col items-center gap-10'>

            {/* Description */}
            <div className='w-11/12 md:mt-20 mt-10 flex flex-col items-center gap-2'>
                <p className='md:text-4xl text-3xl font-semibold text-richblack-900'>
                    Your swiss knife for
                    <HighlightText text={" learning any language"}/>
                </p>

                <p className='font-medium text-richblack-700'>
                    Using spin making learning multiple languages easy. with 20+ languages realistic voice-over, progress tracking, custom schedule and more.
                </p>
            </div>

            {/* Sticky Notes */}
            <div className='w-11/12 md:w-full flex md:flex-row flex-col justify-center 
            items-center md:space-y-0 -space-y-20'>
                <div className=' md:translate-x-20 z-0'>
                    <img src={StickyNotes1} alt="know-your-progress-image" />
                </div>
                <div className='z-10 md:scale-100 scale-105'>
                    <img src={StickyNotes2} alt="compare-with-others-image" />
                </div>
                <div className='z-20 md:-translate-x-28 md:scale-100 scale-105'>
                    <img src={StickyNotes3} alt="plan-your-lessons-image" />
                </div>
            </div>

            {/* Learn More Button */}
            <div>
                <CTAButton active={true} children={"Learn More"} linkto={'/signup'}/>
            </div>
        </div>
    </div>
  )
}

export default SkillSection