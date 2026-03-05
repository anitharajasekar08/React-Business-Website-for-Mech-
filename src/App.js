import Header from "./Component/Header";
import Footer from "./Component/Footer";
import { Routes,Route } from "react-router-dom";
import Homemenu from "./Menu/Homemenu";
import Aboutmenu from "./Menu/Aboutmenu";
import Contactmenu from "./Menu/Contactmenu";
import Servicemenu from "./Menu/Servicemenu";
function App() {
  return (
    <>
    <Header/>
        <Routes>
        <Route path="/" element={<Homemenu/>}/>
        <Route path="/about" element={<Aboutmenu/>}/>
        <Route path='/service' element={<Servicemenu/>}/>
        <Route path="/contact" element={ <Contactmenu/>}/>   
       </Routes>
    <Footer/>
    </>
  );
}
export default App;
