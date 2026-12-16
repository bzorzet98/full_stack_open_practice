import { useState } from 'react'

const Header = (props) => <h1>{props.text}</h1>
const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>
const Statistic = (props) => <p>{props.text}:{props.total}</p>

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleGoodClicks = () => setGood(good + 1)
  const handleNeutralClicks = () => setNeutral(neutral + 1)
  const handleBadClicks = () => setBad(bad + 1)

  return (
    <div>
      <Header text={'Give Feedback'}/>
      <Button onClick={handleGoodClicks} text={'Good'}/>
      <Button onClick={handleNeutralClicks} text={'Neutral'}/>
      <Button onClick={handleBadClicks} text={'Bad'}/>
      <Header text={'Statistics'}/>
      <Statistic text={'Good'} total={good}/>
      <Statistic text={'Neutral'} total={neutral}/>
      <Statistic text={'Bad'} total={bad}/>

    </div>
  )
}

export default App