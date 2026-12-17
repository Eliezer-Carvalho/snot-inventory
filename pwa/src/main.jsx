import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './pages/App.jsx'
import FrontPage from './pages/FrontPage.jsx';


const stand_alone = 
window.matchMedia ('(display-mode: standalone)').matches || 
window.navigator.standalone === true; 


alert(JSON.stringify({
  browser: window.matchMedia('(display-mode: browser)').matches,
  standalone: window.matchMedia('(display-mode: standalone)').matches,
  minimalUI: window.matchMedia('(display-mode: minimal-ui)').matches,
  ios: window.navigator.standalone,
  url: window.location.href
}));


createRoot (document.getElementById ('root')).render (
  
  <StrictMode>
    
    {stand_alone ? <App /> : <FrontPage />} 

  </StrictMode>,

)
