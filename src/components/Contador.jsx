//Creamos este nuevo componente llamado contador.jsx//.
//creamos nuevos fragme dentro de ellos un x de click y agregamos un button de incrememntar//.
//importamos un useState dentro de import react para que tenga interaccion nuestro button//.
//creamos una variable con const llamamos contador y lo que se va a ejecutar setContador que sera igual  aun useState que inicializara en 0//.
//porque el valor inicial de contador es lo que estamos definiendo dentro de useState que inicializa en 0//.
//dentro del button creamos una funcion para que se cuente cuentas veces hacemos click dentro del boton incrementar y esta funcio la llamaremos onClick//.
//seguido de flcha y llamamos la funcion setContador para que ejecute las veces//.
//que demos click dentro del boton que se le sumara + 1 cada vez que se le de click//.
//tambine podemos crear otro boton para decrementar los valores y hacemos//.
//el mismo procedimiento que seria hacer los gragmes y  //.
//llamar la funcion que queremos hacer con onClick={()=>setContador(contador - 1)}//.
//de la misma forma tambien podemos hacer otro boton para limpiar los contadores//.
import React from 'react'

const Contador = ({contador}) => {

   
  return (
    <div>
      <p>Has hecho clic {contador} veces</p>
    


    </div>
  )
}

export default Contador