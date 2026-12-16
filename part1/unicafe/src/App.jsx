import { useState } from 'react'

const Header = (props) => <h1>{props.text}</h1>
const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>
const Statistic = (props) => <p>{props.text}:{props.value}</p>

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
      <Statistic text={'Good'} value={good}/>
      <Statistic text={'Neutral'} value={neutral}/>
      <Statistic text={'Bad'} value={bad}/>
      <Statistic text={'Total feedback'} value={good+neutral+bad}/>
      <Statistic text={'Average'} value={(good*1+neutral*0+bad*-1)/(good+neutral+bad)}/>
      <Statistic text={'Good Feedback percentage'} value={(good)*100/(good+neutral+bad)}/>

    </div>
  )
}

export default App