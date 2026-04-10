import { useState } from "react"

const useDivisa = () => {

  const [valor,setConvertido] = useState(0)
  const usd=17.20
  const convertido = valor*usd
//const valor, convertido, set convertido
  

  return{
    valor,
    convertido,
    setConvertido
  }

}

export default useDivisa