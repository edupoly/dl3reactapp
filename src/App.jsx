import First from "./First";

function App() {
  var n = "Ravina";
  return (
    <div className="mybox">
      Hello App {n}
      <First n={n}></First>
    </div>
  );
}

export default App;
