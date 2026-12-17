import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './pages/App.jsx'
import FrontPage from './pages/FrontPage.jsx';


const stand_alone = 
window.matchMedia ('(display-mode: standalone)').matches || 
window.navigator.standalone === true; 


alert (JSON.stringify ({
    standalone: window.matchMedia('(display-mode: standalone)').matches,
    ios: window.navigator.standalone,
    fullscreen: window.matchMedia('(display-mode: fullscreen)').matches
}));


createRoot (document.getElementById ('root')).render (
  
  <StrictMode>
    
    {stand_alone ? <App /> : <FrontPage />} 

  </StrictMode>,

)
