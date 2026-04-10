import "./App.css"
import {Form} from "./components"
import { useDivisa } from './hooks'
import './App.css'

function App() {
  const {valor, convertido, setConvertido} =useDivisa()

  return (
    <>
    <Form 
    valor={valor}
    convertido={convertido}
    alCambiar ={setConvertido}/>
    </>
  )
}

export default App
