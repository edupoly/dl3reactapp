import Counter from "./Counter";

function App() {
  return (
    <div className="mybox">
      Hello App
      <Counter i={10}>10</Counter>
      <Counter i={25}>20</Counter>
    </div>
  );
}

export default App;
