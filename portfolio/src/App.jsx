import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Project from "./components/Project";
import Education from "./components/Education";
import Skill from "./components/Skill";
import Navbar from "./components/Navbar";

import { BrowserRouter, Routes,Route} from 'react-router-dom'
function App() {
  return (
    <div>
      
     <BrowserRouter>
     <Navbar/>

     
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/project' element={<Project/>}/>
          <Route path='/education' element={<Education/>}/>
          <Route path='/skill' element={<Skill/>}/>
        </Routes>
     
     </BrowserRouter>
    </div>
  );
}

export default App;