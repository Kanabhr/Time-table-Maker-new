import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    loading: false,
    token: localStorage.getItem("token") || null,
};
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setToken: (state, action) => {
            state.token = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        }
    }
});
export const { setToken, setLoading } = authSlice.actions;
export default authSlice.reducer;