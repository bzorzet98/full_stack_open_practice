import { useState } from 'react'

const Display = ({ counter }) => <div>{counter}</div>

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const App = () => {
  const [clicks, setClicks] = useState({
    left: 0, right: 0
  })

  const handleLeftClick = () => {
    const newClicks = { 
      ...clicks,  //right: clicks.right ,
      left: clicks.left + 1 
      
    }
    setClicks(newClicks)
  }
  //const handleLeftClick = () => setClicks({ ...clicks, left: clicks.left + 1 })

  //const handleRightClick = () => setClicks({ ...clicks, right: clicks.right + 1 })

  const handleRightClick = () => {
    const newClicks = { 
      ...clicks, //left: clicks.left, 
      right: clicks.right + 1 
    }
    setClicks(newClicks)
  }

  return (
    <div>
      {clicks.left}
      <button onClick={handleLeftClick}>left</button>
      <button onClick={handleRightClick}>right</button>
      {clicks.right}
    </div>
  )
}
export default App