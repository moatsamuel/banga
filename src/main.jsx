import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Master from './Master.jsx'
import Invento from './Invento.jsx'
import {ProductProvider} from "./context/ProductContext"

createRoot(document.getElementById('root')).render(
 
 <StrictMode>
   
   <ProductProvider>
    <Invento/>
   </ProductProvider>

 </StrictMode>

)
