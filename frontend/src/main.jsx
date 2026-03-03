import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import  {ToastContainer}  from 'react-toastify'
import { BrowserRouter } from "react-router-dom"
import './App.css'
import { store } from './store/Store.jsx'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Provider store = {store}>
      <App/>
      <ToastContainer/>
    </Provider> 
  </BrowserRouter>,
)
