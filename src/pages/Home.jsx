import React from 'react'
import { Link } from 'react-router-dom';
import { FaArrowRight } from "react-icons/fa6";
import HighlightText from '../components/core/HomePage/HighlightText';
import CTAButton from '../components/core/HomePage/CTAButton';
import boxOffice from '../assets/Images/boxoffice.png'
import CodeBlocks from '../components/core/HomePage/CodeBlocks';
import Footer from '../components/common/Footer';
import SkillSection from '../components/core/HomePage/SkillSection';
import ReviewsSection from '../components/core/HomePage/ReviewsSection';
import ExploreMore from '../components/core/HomePage/ExploreMore';

function Home() {
    return (
        <div className='relative'>
            
            {/* Section 1 */}
            <div className='relative mx-auto flex flex-col w-11/12 items-center 
            justify-between max-w-maxContent text-white z-0'>

                {/* Hero Section */}
                <div className='flex flex-col md:items-center items-start'>
                    
                    {/* Instructor Button */}
                    <div className='mt-16'>
                        <Link to={"/signup"}>
                            <div className=' py-2 px-10 rounded-full bg-richblack-700 font-medium
                            text-richblack-200 transition-all duration-200 hover:scale-95 hover:bg-richblack-800 
                            flex justify-center items-center gap-2 shadow-custom-inset w-fit'>
                                <button>Become an Instructor</button>
                                <FaArrowRight />
                            </div>
                        </Link>
                    </div>

                    {/* Hero Descriptions */}
                    <div className='md:text-center'>
                        <div className='lg:text-4xl text-3xl font-semibold mt-7'>
                            Empower Your Future with
                            <HighlightText text={" Coding Skills"} />
                        </div>

                        <div className='mt-4 md:mx-auto w-[90%] md:text-lg text-richblack-300 font-medium'>
                            With our online coding courses, you can learn at your own pace, from anywhere in the world, and get access to a wealth of resources, including hands-on projects, quizzes, and personalized feedback from instructors.
                        </div>
                    </div>
                </div>

                {/* Buttons */}
                <div className='flex gap-7 mt-8'>
                    <div>
                        <CTAButton active={true} linkto={"/login"}>
                            Learn More
                        </CTAButton>
                    </div>

                    <div>
                        <CTAButton active={false} linkto={"/signup"}>
                            Book a Demo
                        </CTAButton>
                    </div>
                </div>

                {/* Image */}
                <div className='relative w-full md:mt-10 py-10 z-0'>
                    <img src={boxOffice} alt="officeImage" style={{width: "100%"}}/>
                    <div className='absolute md:w-1/2 w-2/3 lg:h-1/3 h-1/6 rounded-full 
                    bg-custom-codeblock2 md:blur-3xl blur-2xl md:top-20 top-14 left-1/2 -translate-x-1/2 -z-10'></div>
                </div>

                {/* codeblocks section 1 */}
                <div className='w-full'>
                    <CodeBlocks
                        position={"md:flex-row flex-col"}
                        heading={
                            <div className='md:text-4xl text-3xl font-semibold'>
                                Unlock your
                                <HighlightText text={" coding potential "}/>
                                with our online courses.
                            </div>
                        }
                        subheading={"Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."}
                        ctabtn1={
                            {
                                btnText: "Try it Yourself",
                                linkto: "/signup",
                                active: true
                            }
                        }
                        ctabtn2={
                            {
                                btnText: "Learn More",
                                linkto: "/login",
                                active: false
                            }
                        }
                        codeblock={
                            `<!DOCTYPE html>\n<html>\n<head><title>Example</title>\n<link rel="stylesheet" href="styles.css">\n</head>\n<body>\n<h1><a href="/">Header</a>\n<nav>\n<a href="one/">One</a><a href="two/">Two</a><a href="three/">Three</a>\n</nav>`
                        }
                        gradient={'bg-custom-codeblock1'}
                    />
                </div>

                {/* codeblocks section 2 */}
                <div className='w-full'>
                    <CodeBlocks
                        position={"md:flex-row-reverse flex-col"}
                        heading={
                            <div className='md:text-4xl text-3xl font-semibold'>
                                Start
                                <HighlightText text={" coding "}/><br/>
                                <HighlightText text={" in seconds "}/>
                            </div>
                        }
                        subheading={"Go ahead, give it a try. Our hands-on learning environment means you'll be writing real code from your very first lesson."}
                        ctabtn1={
                            {
                                btnText: "Continue Lesson",
                                linkto: "/signup",
                                active: true
                            }
                        }
                        ctabtn2={
                            {
                                btnText: "Learn More",
                                linkto: "/login",
                                active: false
                            }
                        }
                        codeblock={
                            `<!DOCTYPE html>\n<html>\n<head><title>Example</title>\n<link rel="stylesheet" href="styles.css">\n</head>\n<body>\n<h1><a href="/">Header</a>\n<nav>\n<a href="one/">One</a><a href="two/">Two</a><a href="three/">Three</a>\n</nav>`
                        }
                        gradient={'bg-custom-codeblock2'}
                    />
                </div>

                {/* Explore Section */}
                <ExploreMore/>
            </div>

            {/* Section 2 */}
            <div className='w-full h-full bg-pure-greys-5'>
                <SkillSection/>
            </div>

            {/* Section 3 */}
            <div className='md:max-w-maxContent w-11/12 mx-auto md:my-16 my-10'>
                <ReviewsSection/>
            </div>

            {/* Section 4- Footer */}
            <Footer/>

        </div>
    )
}

export default Home