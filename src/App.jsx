import CourseMaster from "./components/CourseMaster";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar a={100} b={"Rithika"}>
        Sreeleela
      </Navbar>
      <Hero></Hero>
      <CourseMaster></CourseMaster>
    </div>
  );
}

export default App;
