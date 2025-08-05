/*
  Meaning of "Component"

*/

import AboutUs from "./AboutUs";
import Home from "./Home";
import Service from "./Service";


function App(){
  return(
    <div className=" bg-slate-200  flex justify-center  items-center gap-x-[50px] h-screen w-screen">
      {/* <h2 className="text-8xl text-amber-50">Hello React</h2> */}
      <div className=" bg-yellow-500 h-60 w-60 rounded-4xl"></div>
      <div className=" bg-green-500 h-60 w-60 rounded-4xl"></div>
      <div className=" bg-blue-500 h-60 w-60 rounded-4xl">x</div>

      
      <Home  data="Home Page" image="https://www.shutterstock.com/shutterstock/photos/1146069941/display_1500/stock-vector-welcome-poster-with-spectrum-brush-strokes-on-white-background-colorful-gradient-brush-design-1146069941.jpg" />
      <AboutUs image="https://imgv3.fotor.com/images/slider-image/A-clear-close-up-photo-of-a-woman.jpg" />
      <Service image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq5jbPNHTCSM14z1-QG6dCtaTLK8KcNThp5A&s" />
    </div>
  )
}

export default App;