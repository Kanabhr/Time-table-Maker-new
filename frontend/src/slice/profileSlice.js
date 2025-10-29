import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    loading: false,
    user : null
};
const authSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        setProfile: (state, action) => {
            state.user = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        }
    }
});
export const { setProfile, setLoading } = authSlice.actions;
export default authSlice.reducer;