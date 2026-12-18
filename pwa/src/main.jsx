import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './pages/App.jsx'
import Front_Page from './pages/FrontPage.jsx';


const stand_alone = 
window.matchMedia ('(display-mode: standalone)').matches || 
window.navigator.standalone === true; 

createRoot (document.getElementById ('root')).render (
  
  <StrictMode>
    
    {stand_alone ? <App /> : <Front_Page />} 
    {/*<App/>*/}

  </StrictMode>,

)
