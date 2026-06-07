import { useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import Home from "./pages/Home";
import Details from "./pages/Details";
// import Discography from "./components/Discography";
function App() {
  // useEffect(() => {
  //   AOS.init({
  //     duration: 800, // animation duration in ms
  //     once: true, // animate only once (not every scroll)
  //     easing: "ease-out",
  //   });
  // }, []);
  return (
    <>
      <main className="font-primary min-h-screen w-full">
        <Details />
      </main>
    </>
  );
}

export default App;
