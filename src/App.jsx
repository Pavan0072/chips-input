import React, { useState } from 'react'

const ChipsInput = () => {
  const [input,setInput]=useState('')
  const [chips,setChips]=useState([])

  const handleInputChange=(e)=>{
    setInput(e.target.value)
    
  }
  const handleInputKeyDown =(e)=>{
    if(e.key==='Enter'&&input.trim()!==''){
      setChips(prev=>[...prev,input])
      setInput('')
 
    }
  }
  const handleDeleteChip =(index)=>{
    let copyChips=[...chips]
    copyChips.splice(index,1)
    setChips(copyChips)

  }
  return (
    <div className='container'>
      <h1>Chips input</h1>
      <input className='textbox' 
      type='text'placeholder='Type a chip and press tag ' 
      onChange={handleInputChange} 
      onKeyDown={handleInputKeyDown } value={input}/> 
      <div className='chips-section'>
        {chips.map((chip,index)=>{
        return<div className='chip' key={index}>{chip}<button onClick={() => handleDeleteChip(index) }>X</button></div>
      })}
      </div>
      
    </div>
    
  )
}

export default ChipsInput
