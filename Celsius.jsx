import React from 'react'

const Celsius = ({onCelsiusChange , celsius}) => {
  return (
    <div>
        <label>Enter in Celsius :</label>
        <input value={celsius} onChange={e => onCelsiusChange(e.target.value)} type="text" placeholder='Celsius'/>
    </div>
  )
}

export default Celsius