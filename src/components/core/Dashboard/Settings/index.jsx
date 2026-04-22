import React from 'react'
import ChangeProfilePicture from './ChangeProfilePicture'
import EditProfile from './EditProfile'
import UpdatePassword from './UpdatePassword'
import DeleteAccount from './DeleteAccount'


function Settings() {
    return (
        <div>
            <h1>Settings</h1>

            <div>
                {/* Change profile pic */}
                <ChangeProfilePicture/>

                {/* Edit Profile information */}
                <EditProfile/>

                {/* Update Password */}
                <UpdatePassword/>

                {/* Delete Account */}
                <DeleteAccount/>
            </div>
        </div>
    )
}

export default Settings