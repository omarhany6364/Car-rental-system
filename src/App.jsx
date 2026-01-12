import Navbar from './Components/Navbar'
import Header from './Components/Header'
import Card from './Components/Card'
import Search from './Components/Search'

import Cars from './Components/cars'
import SignUp from './Components/Signup'
import Login from './Components/Login'


import { Routes, Route } from 'react-router-dom'
import CarCard from './Components/Car Card'

function App() {
  return (
    <>
      {/* ثابت في كل الصفحات */}
      <Navbar />
 
      <Routes>
        
      <Route path='/'         element={<><Header/> <Card/>  <CarCard/></>}></Route>
      <Route path='/Search'   element={<Search/>}>    </Route>
    
      <Route path='/Card'     element={<Card/>}>      </Route>
      <Route path='/CarCard'  element={<CarCard/>}>   </Route>
      <Route path='/SignUp'   element={<SignUp/>}>    </Route>
      <Route path='/Login'    element={<Login/>}>     </Route>
      <Route path='/Cars'     element={<Cars/>}>      </Route>
     
      </Routes>


      
    </>
  )
}

export default App;
