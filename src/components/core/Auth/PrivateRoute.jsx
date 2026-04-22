import { useSelector } from 'react-redux'
import { Navigate, useNavigate } from 'react-router-dom';

function PrivateRoute({children}) {

    const {token} = useSelector((state) => state.auth);

    // Authorised/Logged-In access only. Ex: dashboard/my-profile
    if(token !== null) {
        return children;
    }
    // Unauthorised
    else {
        return <Navigate to={'/login'}/>
    }
}

export default PrivateRoute