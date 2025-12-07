import Navbar from "./components/Navbar"
import Hero from "./components/Hero";
import Offers from "./components/offer";
import Plan from "./components/plan";
import Rooms from "./components/Rooms";
import ImageSlider from "./components/imageSlider";
import Footer from "./components/Footer";

function App() {
  return(
    <>
    <Navbar/>
    <Hero/>
    <Offers/> 
    <Plan/>
    <Rooms/>
    <ImageSlider/>
    <Footer/>
    </>
  )
}

export default App;