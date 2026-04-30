import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './app/store.js'

createRoot(document.getElementById('root')).render(
  //StrictMode show or render the state twice. so if you want to don't show it twice remove this.
  // <StrictMode>
    <Provider store={store}>
    <App />
    </Provider>
  // </StrictMode>,
)
