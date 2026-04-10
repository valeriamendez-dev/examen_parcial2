import "./Form.css"
interface Props {
  valor: number
  convertido: number
  alCambiar:(val:number)=>void
  
    
}
function Form({valor, convertido, alCambiar}:Props){
    return(
    <>
    <div className="form-container">
      <form className="form">
        <h2>Convertidor Pesos → Dólares</h2>
        <label htmlFor="usd">Precio en USD</label>
        <input
          id= "usd"
          type="number"
          name=""
          placeholder="Ingresa dólares"
          onChange={(e)=>alCambiar(Number(e.target.value))}
          value={valor || ""}
        />
        <label htmlFor="mxn">Precio en MXN</label>
        <input 
        type="text"
        name=""
        id="mxn"
        disabled
        value={convertido>0?convertido:""}/>
      </form>

    </div></>
  )
}

export default Form