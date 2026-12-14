import Nav from "../component/Nav"
import Sidebar from "../component/Sidebar"
function Home(){
    return(
    
        <div className="w-[100vw] h-[100vh]  bg-gradient-to-br from-[#071A14] via-[#102820] to-[#04110D] relative">
          
             
        <Nav/>
        <Sidebar/>
        </div>
    )
}
export default Home