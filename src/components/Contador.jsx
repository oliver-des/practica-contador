import { useState } from "react"
import './Contador.css'

export const Contador = ({ valor = 5 }) => {

    const [contador, setContador] = useState(valor)

    const handleClickIncrementar = () => {

        return setContador(contador + 1)
    }


    const handleClickDecrementar = () => {

        return setContador(contador - 1)
    }


    const handleClickResetear = () => {

        return setContador(valor)
    }

    return (
        <>
            <h1>Contador</h1>

            <h2>El valor es: {contador}</h2>

            <div className="contenedor-botones">

                <button className="contador-boton incrementar" onClick={handleClickIncrementar}>Incrementar</button>

                <button className="contador-boton decrementar" onClick={handleClickDecrementar}>Decrementar</button>

                <button className="contador-boton resetear" onClick={handleClickResetear}>Resetear</button>
            
            </div>

        </>
    )
}
