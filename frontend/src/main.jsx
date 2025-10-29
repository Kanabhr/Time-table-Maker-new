import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import { Toaster } from 'react-hot-toast'
import { Provider } from 'react-redux'
import rootReducer from "./reducer";
import { configureStore } from "@reduxjs/toolkit";
import App from './App.jsx'

// Create Redux store
const store = configureStore({ 
  reducer: rootReducer, 
});

const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <Provider store={store}>
    <BrowserRouter>
      <Toaster />
      <App />
    </BrowserRouter>
    </Provider>
  </StrictMode>,
)
