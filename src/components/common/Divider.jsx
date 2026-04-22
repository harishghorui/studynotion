import React from 'react'

function Divider({height, width, color}) {
    return (
        <div className={`${color} ${height} ${width}`}></div>
    )
}

export default Divider