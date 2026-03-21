import { useState } from "react"
import Header from "./components/header/Header"
import PokemonList from "./components/pokemon/PokemonList"

function App() {
  const [selectedType, setSelectedType] = useState("");

  return (
    <>
      <Header setSelectedType={setSelectedType}/>
      <PokemonList selectedType={selectedType}/>
    </>
  )
}

export default App
