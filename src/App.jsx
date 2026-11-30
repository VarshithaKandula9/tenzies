import Die from './Die.jsx'
import { useState } from 'react'
import {nanoid} from 'nanoid'

export default function App(){
   function generateAllNewDice(){

    console.log("clicked")
    const newDice=[]
    for( let i=0;i<10;i++)
    {
      const rand=Math.ceil(Math.random()*6)
   
      newDice.push({value:rand,isHeld:false,id:nanoid()})

    }
    return newDice
  }

const [diceArray,setDiceArray]=useState(generateAllNewDice)
const GameWon=diceArray.every(die=>die.isHeld)&&diceArray.every(die=>die.value===diceArray[0].value)
function handleNewGame()
{
  setDiceArray(generateAllNewDice)
}  
 function rollDice()
{ 
    setDiceArray(prevDice=>prevDice.map(die=>die.isHeld?die:{...die,value:Math.ceil(Math.random()*6)}));
}
  function holdDice(id)
  {
    setDiceArray(oldDice=>oldDice.map(die=>die.id === id?{...die,isHeld:!die.isHeld}:die
      )
    )
  }
  return (
    <main>
        <h1 className="title">Tenzies</h1>
        <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="Die-component">
      {diceArray.map((val)=>(
        <Die key={val.id} number={val.value} isHeld={val.isHeld} onClick={()=>holdDice(val.id)} />
      )
     )
     }
      </div>
     {GameWon?<button onClick={handleNewGame} className='roll-dice'>New Game</button>:<button className='roll-dice' onClick={rollDice}>Roll</button>
   }

      
    </main>
  )
}