import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Add from "./pages/Add";
import Orders from "./pages/Orders"
import Lists from "./pages/Lists";
import Login from "./pages/Login";
import { adminDataContext } from "./context/AdminContext";
import { useContext } from "react";

function App() {
  let { adminData } = useContext(adminDataContext)
  return (
    <>
      {! adminData ? <Login /> : <>

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/add' element={<Add />} />
          <Route path='/list' element={<Lists />} />
          <Route path='/login' element={<Login />} />
           <Route path="/orders" element={<Orders />} />
        </Routes>
      </>
      }
    </>
  )
}
export default App;