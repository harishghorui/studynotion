import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null,
    profileDetails : localStorage.getItem("profileDetails") ? JSON.parse(localStorage.getItem("profileDetails")) : null,
    loading: false,
}

export const profileSlice = createSlice({
    name: "profile",
    initialState,

    reducers: {
        setUser(state, value) {
            state.user = value.payload
        },
        setProfileDetails(state, value) {
            state.profileDetails = value.payload
        },
        setLoading(state, value) {
            state.loading = value.payload
        }
    }
})

export default profileSlice.reducer;
export const { setUser, setLoading, setProfileDetails } = profileSlice.actions;