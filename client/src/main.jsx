import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AppRoutes from './routes/index.jsx';
import { BrowserRouter } from 'react-router-dom';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
    {/* <AppRoutes/> */}
  </BrowserRouter>,
)
