import { useState } from 'react'

const Display = ({ counter }) => <div>{counter}</div>

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const App = () => {
  const [ counter, setCounter ] = useState(0)
  const increaseByOne = () => setCounter(counter + 1)
  const decreaseByOne = () => setCounter(counter - 1)
  const setToZero = () => setCounter(0)
  return (
    <div>
      <Display counter={counter}/>
      <Button onClick={increaseByOne} text={'+1'}/>
      <Button onClick={decreaseByOne} text={'-1'}/>
      <Button onClick={setToZero} text={'0'}/>
    </div>
  )
}
export default App