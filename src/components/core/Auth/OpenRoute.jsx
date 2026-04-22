import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom';

function OpenRoute({children}) {

    const {token} = useSelector((state) => state.auth);

    // Unathorised/Open access only. Eg: forgot password path
    if(token === null) {
        return children
    }
    // Authorised/Logged-In
    else {
        return <Navigate to={'/dashboard/my-profile'} />
    }
}

export default OpenRoute