import "./App.css";
import Card from "./components/Card/Card";
import { cards } from "./cards";

function App() {
  return (
    <div className="App">
      <div className="cardList">
        <Card card={cards[0]} />
        <Card card={cards[1]} />
      </div>
    </div>
  );
}

export default App;
