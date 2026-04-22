import jwt from 'jsonwebtoken';

// auth
export const auth = async (req, res, next) => {
    
    try {
        // fetch token
        const token = req.cookies.token || req.body.token || req.header("Authorization").replace("Bearer ", "");

        // if token not present
        if(!token) {
            return res.status(401).json({
                success:false,
                message:"Token not present"
            })
        }

        // decode the token
        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET);

            req.user = decode;

        } catch (err) {
            return res.status(401).json({
                success:false,
                message:"Token is invalid"
            })
        }

        next()

    } catch (err) {
        res.status(401).json({
            success:false,
            message:"Authorization Failed",
            error:err.message
        })
    }
}

// isStudent
export const isStudent = async (req, res, next) => {
    try {
        const {accountType} = req.user; // destruct accountType

        if(accountType !== "Student") {
            return res.status(401).json({
                success:false,
                message:"This is a protected route for Students"
            })
        }

        next();

    } catch (err) {
        res.status(500).json({
            success:false,
            message:"User cannot be verified, please try again later",
            error:err.message
        })
    }
}

// isInstructor
export const isInstructor = async (req, res, next) => {
    try {
        const {accountType} = req.user; // destruct accountType

        if(accountType !== "Instructor") {
            return res.status(401).json({
                success:false,
                message:"This is a protected route for Instructors"
            })
        }

        next();

    } catch (err) {
        res.status(500).json({
            success:false,
            message:"User cannot be verified, please try again later",
            error:err.message
        })
    }
}

// isAdmin
export const isAdmin = async (req, res, next) => {
    try {
        const {accountType} = req.user; // destruct accountType

        if(accountType !== "Admin") {
            return res.status(401).json({
                success:false,
                message:"This is a protected route for Admin"
            })
        }

        next();

    } catch (err) {
        res.status(500).json({
            success:false,
            message:"User cannot be verified, please try again later",
            error:err.message
        })
    }
}

