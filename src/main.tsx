import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './main.css'
import Header from './Header/Header.tsx'
import Next from './next/Next.tsx'
import Today from './today/Today.tsx'
import Products from './middle/middle.tsx'




createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header />
    <Next />
    <Today />
    <Products />
   
  </StrictMode>,
)
