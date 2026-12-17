import { useState } from 'react'

const Header = (props) => <h1>{props.text}</h1>
const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>
const StatisticDisplay = ({text, value}) => <p>{text}:{value}</p>

const StatisticTable = ({good, neutral, bad, total, average, good_proportion}) => {
  if (total == 0){
    return (<><p>No data yet</p></>)
  }
  else {
    return (<table>
      <tr>
        <td>Good</td>
        <td>{good}</td>
      </tr>
      <tr>
        <td>Neutral</td>
        <td>{neutral}</td>
      </tr>
      <tr>
        <td>Bad</td>
        <td>{bad}</td>
      </tr>
      <tr>
        <td>Total</td>
        <td>{total}</td>
      </tr>
      <tr>
        <td>Average</td>
        <td>{average}</td>
      </tr>
      <tr>
        <td>Good Feedback percentage</td>
        <td>{good_proportion}</td>
      </tr>
    </table>)
  }
}

const Statistic = ({good, neutral, bad}) => {
  const total = good + neutral + bad
  const division = (num, denom) => {
    if (denom == 0) {
      return null
    }
    else {
      return num/denom
    }
  }
  if (total>0){
    return (
    <>
      <Header text={'Statistics'}/>
      <StatisticDisplay text={'Good'} value={good}/>
      <StatisticDisplay text={'Neutral'} value={neutral}/>
      <StatisticDisplay text={'Bad'} value={bad}/>
      <StatisticDisplay text={'Total feedback'} value={total}/>
      <StatisticDisplay text={'Average'} value={division(good-bad , total)}/>
      <StatisticDisplay text={'Good Feedback percentage'} value={division(good*100, total)}/>
      <Header text={'Statistics as table'}/>
      <StatisticTable good={good} neutral={neutral} bad={bad} total={total} average={division(good-bad , total)} good_proportion={division(good*100, total)}/>
    </>
  )
  }
  else {
    return (
    <>
    <Header text={'Statistics'}/>
    <p>No feedback yet</p>
    </>

    )
  }
  
}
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
      <Statistic good={good} neutral={neutral} bad={bad}/>
    </div>
  )
}

export default App