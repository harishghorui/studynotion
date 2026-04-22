import React from 'react'
import { Link } from 'react-router-dom'

function FooterCard({heading, subHeadings}) {

    return (
        <div className='flex flex-col gap-2 mb-10'>
            <div className='text-richblack-100 font-semibold'>
                {heading}
            </div>

            {
                subHeadings.map((subHeading, index) => (
                    <div className='text-richblack-400 text-sm' key={index}>
                        <Link to={subHeading.link}>
                            {subHeading.title}
                        </Link>
                    </div>
                ))
            }
                
        </div>
    )
}

export default FooterCard