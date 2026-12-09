import { useState } from 'react'
import './Contador.css'

export const ContadorMaxMin = ({ valor = 10, limiteMaximo = 100, limiteMinimo = 10, intervalo = 10 }) => {

    const [contador, setContador] = useState(valor)


    const handleClickIncrementar = () => {

        setContador((contador) => {

            if (contador + intervalo <= limiteMaximo) {
            
                return contador + intervalo
            
            } else {
            
                console.log(`El limite maximo es de ${limiteMaximo}`)
                return limiteMaximo
            
            }
        })

    }


    //setContador((contador) => {return contador + 10})


    //     setContador((contador) => {

    //         const limite = 70

    //         if (contador + 10 <= limite) {

    //             return contador + 10
    //         } else {

    //             alert(`Has superado el limite maximo de ${limite}`)
    //             return valor
    //         }

    //     })
    // }


    const handleClickDecrementar = () => {

        setContador((contador) => {

            if(contador - intervalo >= limiteMinimo) {

                return contador - intervalo

            } else {

                console.log(`El limite minimo es de ${limiteMinimo}`)
                return limiteMinimo
            }
        })
    }


    const handleClickResetear = () => {

        setContador(valor)
    }


    return (
        <>
            <h1>Contador</h1>

            <h2>El valor es: {contador}</h2>

            <div className='contenedor-botones'>

                <button className='contador-boton incrementar' onClick={handleClickIncrementar}>Incrementar +10</button>

                <button className='contador-boton decrementar' onClick={handleClickDecrementar}>Decrementar -10</button>

                <button className='contador-boton resetear' onClick={handleClickResetear}>Resetear</button>

            </div>

        </>
    )
}