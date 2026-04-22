import React, { useState } from 'react'
import { HomePageExplore } from '../../../data/homepage-explore'
import HighlightText from './HighlightText';
import CourseCard from './CourseCard';

function ExploreMore() {

    const [currentTab, setCurrentTab] = useState(HomePageExplore[0]?.tag || "");
    const [courses, setCourses] = useState(HomePageExplore[0]?.courses || []);
    const [currentCard, setCurrentCard] = useState(HomePageExplore[0]?.courses[0].heading || "");

    const setMyCards = (value) => {
        setCurrentTab(value)
        const result = HomePageExplore.find((items) => items.tag === value)
        if(result) {
            setCourses(result.courses)
            setCurrentCard(result.courses[0].heading)
        }
        else {
            setCourses([])
            setCurrentCard("")
        }
    };

    return (
        <div className='relative w-full flex flex-col items-center gap-10 
        lg:mb-56 mb-96 lg:pb-0 pb-96 cursor-pointer'>
            {/* Description */}
            <div className='flex flex-col items-start sm:items-center'>
                <p className='md:text-4xl text-3xl font-semibold text-richblack-5'>
                    Unlock
                    <HighlightText text={" the Power of Code"} />
                </p>

                <p className=' text-richblack-300 font-medium'>
                    Learn to Build Anything You Can Imagine
                </p>
            </div>

            {/* Tabs */}
            <div className='hidden lg:flex bg-richblack-800 rounded-l-3xl rounded-r-3xl py-1 px-6 gap-1'>
                {
                    HomePageExplore.map((tab, index) => (
                        <button 
                            key={index} 
                            className={`rounded-2xl px-5 py-1 
                                ${tab.tag !== currentTab ? "hover:bg-richblack-900" : ""} 
                                ${tab.tag === currentTab ? "bg-richblack-900" : ""}`
                            }
                            onClick={() => setMyCards(tab.tag)}
                        >
                                {tab.tag}
                        </button>
                    ))
                }
            </div>

            {/* Cards */}
            <div className='absolute flex lg:flex-row flex-col justify-center items-center 
            gap-8 lg:top-44 top-32'>
                {
                    courses.map((card, index) => {
                        return <CourseCard
                            key={index}
                            heading={card.heading}
                            description={card.description}
                            level={card.level}
                            lessionNumber={card.lessionNumber}
                            currentCard={currentCard}
                            setCurrentCard={setCurrentCard}
                        />
                    })
                }
            </div>
            
        </div>
    )
}

export default ExploreMore