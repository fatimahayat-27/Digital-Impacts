
import './App.css'
import { Routes, Route, Router } from 'react-router-dom';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './NAVBAR/navbar';
import Home from './HOME/home';
import Services from './SERVICES/services';
import About from './ABOUT/about';
import Portfolio from './PORTFOLIO/portfolio';
function App() {
  

  return (
    <>
         <Navbar /> 
         
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Services" element={<Services />} /> 
          <Route path="/About" element={<About />}/>
          <Route path="/Portfolio" element={ <Portfolio /> }/>
        </Routes>
    </>
  )
}

export default App
