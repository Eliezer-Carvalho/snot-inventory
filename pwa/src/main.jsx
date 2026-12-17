import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './pages/App.jsx'


const stand_alone = 
window.matchMedia ('(display-mode: standalone)').matches || 
window.navigator.standalone === true; 

console.log (stand_alone);

createRoot (document.getElementById ('root')).render (
  
  <StrictMode>
    
  {/* {stand_alone ? <App /> : <InstallScreen />} */}

    <App />
  
  </StrictMode>,

)
