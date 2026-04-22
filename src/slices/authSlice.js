import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    signupData: null,
    loading: false,
    token : localStorage.getItem("token") ? JSON.parse(localStorage.getItem("token")) : null
}

export const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        setSignupData: (state, value) => {
            state.signupData = value.payload
        },
        setToken: (state, value) => {
            state.token = value.payload
        },
        setLoading(state, value) {
            state.loading = value.payload;
        },
    }
})

export default authSlice.reducer;
export const { setSignupData, setToken, setLoading } = authSlice.actions;