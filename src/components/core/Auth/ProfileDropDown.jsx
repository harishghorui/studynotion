import React, { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AiOutlineCaretDown } from "react-icons/ai"
import useOnClickOutside from '../../../hooks/useOnClickOutside';
import { Link, useNavigate } from 'react-router-dom';
import { VscDashboard, VscSignOut } from "react-icons/vsc"
import { logout } from '../../../services/operations/authAPI'
import ConfirmationModal from '../../common/ConfirmationModal';

function ProfileDropdown() {
    const user = useSelector((state) => state.profile.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false); //flag for dropdown menu
    const dropdownRef = useRef();
    const [confirmation, setConfirmation] = useState(false);

    // hook for checking click outside the dropdown
    useOnClickOutside(dropdownRef, () => setOpen(false))
    if (!user) return null

    return (
        <button 
            className='relative'
            onClick={() => setOpen(!open)}
        >
            
            {/* Profile Pic */}
            <div className='flex items-center gap-x-1'>
                <img src={user.image} alt="profile-pic" 
                    className='aspect-square w-[30px] rounded-full object-cover'
                />
                <AiOutlineCaretDown className="text-sm text-richblack-100" />
            </div>

            {/* Dropdown menu */}
            {
                open && (
                    <div 
                        ref={dropdownRef}
                        onClick={(e) => e.stopPropagation()}
                        className='absolute top-[118%] right-0 z-[1000] divide-y-[1px] divide-richblack-700 
                        overflow-hidden rounded-md border-[1px] border-richblack-700 bg-richblack-800'
                    >
                        {/* Go to myProfile */}
                        <Link to="/dashboard/my-profile" onClick={() => setOpen(false)}>
                            <div className="flex w-full items-center gap-x-1 py-[10px] px-[12px] text-sm 
                            text-richblack-100 hover:bg-richblack-700 hover:text-richblack-25">
                                <VscDashboard className="text-lg" />
                                Dashboard
                            </div>
                        </Link>

                        {/* Logout */}
                        <div
                            onClick={() => setConfirmation(!confirmation)}
                            className="flex w-full items-center gap-x-1 py-[10px] px-[12px] text-sm 
                            text-richblack-100 hover:bg-richblack-700 hover:text-richblack-25"
                        >
                            <VscSignOut className="text-lg" />
                            Logout
                        </div>

                    </div>
                )
            }

            {/* Logout Modal */}
            {confirmation && 
                <ConfirmationModal 
                    modalData={{
                        text1:"Are you sure?",
                        text2:"You will be logged out of your account.",
                        btn1Handler: () => {
                            dispatch(logout(navigate))
                            setOpen(false)
                            setConfirmation(!confirmation)
                        },
                        btn1Text:"Logout",
                        btn2Handler: () => {
                            setConfirmation(!confirmation)
                        },
                        btn2Text:"Cancel"
                    }}
                />
            }
        </button>
    )
}

export default ProfileDropdown