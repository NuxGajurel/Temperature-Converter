import React from 'react'

const Fahrenheit = ({onFahrenheitChange , fahrenheit}) => {
  return (
    <div>
        <label> Enter in Fahrenheit</label>
        <input onChange={e => onFahrenheitChange(e.target.value) }  value={fahrenheit} type="text" placeholder='Fahrenheit'/>
        </div>
  )
}

export default Fahrenheit