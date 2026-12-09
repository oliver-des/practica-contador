import { useState } from "react"

export const Contador = ({ valor = 5 }) => {

 const [contador, setContador] = useState(valor)

    const handleClickIncrementar = () => {
      

        return setContador(contador + 1)
    }

    const handleClickDecrementar = () => {

        // valor = valor - 1
        console.log('Decrementa')
    }

    const handleClickResetear = () => {

        // valor = valor + 5
        console.log('Resetearrr')
    }

    console.log(contador)

    return (
        <>
            <h1>Contador</h1>
            <h2>El valor es: {contador}</h2>
            <button onClick={handleClickIncrementar}>Incrementar</button>

            <button onClick={handleClickDecrementar}>Decrementar</button>

            <button onClick={handleClickResetear}>Resetear</button>
        </>
    )
}
