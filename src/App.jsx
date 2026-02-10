import {Routes, Route, Link} from "react-router";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Car from "./components/Car/Car";
import Destination from "./components/Destination/Destination";
import Hobby from "./components/Hobby/Hobby";

function App() {
 

  return (
    <>
    <nav>
      <Link to="/">
        Home
      </Link>
      <Link to="/about">
      About 
      </Link>
      <Link to="/car">
      Car 
      </Link>
      <Link to="/destination">
      Destination
      </Link>
      <Link to="/hobby">
      Hobby 
      </Link>
    </nav>
     <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      <Route path="/about" element={<About></About>}></Route>
      <Route path="/car" element={<Car></Car>}></Route>
      <Route path="/destination" element={<Destination></Destination>}></Route>
      <Route path="/hobby" element={<Hobby></Hobby>}></Route>
      
     </Routes>
    </>
  )
}

export default App
