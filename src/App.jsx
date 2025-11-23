import { useState } from "react"
import Contador from "./components/Contador"
import Controles from "./components/Controles"
import Props from "./Components/Props"
import InputTexto from "./components/InputTexto"
import Formulario from "./components/Formulario"
import MensajeCondicional from "./components/MensajeCondicional"
import Sesion from "./components/Sesion"
import MensajeConsola from "./components/MensajeConsola"
import ContadorEfect from "./Components/ContadorEfect"
import ConsumoApi from "./components/ConsumoApi"
function App() {

   const [contador, setContador] = useState(0)
 
  const nombre = "Jose"
  const apellidos = "Aburto"
  return (
    <>
     <Props nombre={nombre} apellidos={apellidos}/>
     <hr/>
     <Contador contador={contador}/>
     <Controles setContador={setContador}/>
     <hr/>
     <InputTexto/>
     <hr/>
     <Formulario/>
     <hr/>
     <MensajeCondicional/>
     <hr/>
     <Sesion/>
     <hr/>
     <MensajeConsola/>
     <hr/>
     <ContadorEfect/>
      <hr/>
      <ConsumoApi/>


    </>
  )
}

export default App