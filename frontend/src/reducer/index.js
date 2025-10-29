import {combineReducers} from '@reduxjs/toolkit';
import authReducer from '../slice/authSlice';
import profileReducer from '../slice/profileSlice';

const rootReducer = combineReducers({
    // Add your reducers here
    auth : authReducer,
    profile : profileReducer
});

export default rootReducer;