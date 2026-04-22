import React from 'react'
import { Link } from 'react-router-dom'

function CTAButton({children, active, linkto}) {
  return (
    <Link to={linkto}>

      <button className={`text-center lg:px-6 px-3 py-3 rounded-md font-bold
      ${active ? " bg-yellow-50 text-richblack-900" : "bg-richblack-800 text-richblack-5"}
      hover:scale-95 transition-all duration-200 shadow-custom-inset2`
      }
      >
        {children}

      </button>

    </Link>
  )
}

export default CTAButton