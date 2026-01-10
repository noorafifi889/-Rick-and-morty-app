import "./App.css";
import { Routes, Route } from "react-router-dom"
import Character from "./page/Character";
import SingleCard from "./page/SingleCard";

function App() {

  return <>


    <Routes>
      <Route path="/" element={<Character/> } />
<Route path="/character/:id" element={<SingleCard />} />
    </Routes>


  </>


}

export default App;
