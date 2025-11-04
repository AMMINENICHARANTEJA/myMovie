import React from "react";
import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom"
import GetMovies from "./GetMovies";
let App=()=>{
return(
  <div>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<GetMovies/>}/>  
      <Route path="*" element={<Navigate to="/pagenotfound"/>}/>
      <Route path="/pagenotfound" element={<Error/>}/>
    </Routes>
    </BrowserRouter>
  </div>
)
}
export default App