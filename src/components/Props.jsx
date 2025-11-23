//En este caso Props.jsx depende trabajar con App.jsx//.
import React from 'react'

const Props = ({nombre, apellidos}) => {
  return (
    <div>
      hola, {nombre} {apellidos}
    </div>
  )
}

export default Props