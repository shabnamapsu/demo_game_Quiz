

import { BrowserRouter,Routes,Route } from "react-router-dom"
import Homepage from "./Homepage";
import A from "./component/A";
import B from "./component/B";
import C from "./component/C";
// import {  } from "module";

function App() {
  
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/levelA" element={<A />} />
        <Route path="/levelB" element={<B/>}/>
        <Route path="/levelC" element={<C />} />
        {/* <Route path="/loginform" element={< Loginform/>}/> */}
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;
