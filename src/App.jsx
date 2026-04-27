import "./App.css"
import ButtonComponent from "./Components/ButtonComponent"
import ImageComponent from "./Components/ImageComponent"
function App() {
  return (
    <>
      <ImageComponent
        src="https://i.pinimg.com/1200x/bb/0a/ba/bb0aba433814f2033bd64c6c30ed4788.jpg"
        alt="immagine di esempio"
      />
      <div>
        <ButtonComponent value="cliccami bello" />
        <ButtonComponent value="cliccami brutto" />
        <ButtonComponent value="cliccami ...." />
      </div>
    </>
  )
}

export default App
