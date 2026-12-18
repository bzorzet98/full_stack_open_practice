import { useState } from 'react'

const Header = (props) => <h1>{props.text}</h1>

const DisplayAnecdote = (props) => {
  console.log(props)
  return (
    <>
    <Header text='Anecdotes'/>
    <p>{props.anecdotes[props.selected].text}</p>
    <p>Votes: {props.anecdotes[props.selected].votes}</p>
    </>
  )
      
}

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const App = () => {
  const anecdotes0 = [
    {
    text: 'If it hurts, do it more often.',
    votes: 0
    },
    {
    text: 'Adding manpower to a late software project makes it later!',
    votes: 0
    },
    {
    text: 'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    votes: 0
    },
    {
    text: 'Premature optimization is the root of all evil.',
    votes: 0
    },
    {
    text: 'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    votes: 0
    },
    {
    text: 'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    votes: 0
    },
    {
    text: 'The only way to go fast, is to go well.',
    votes: 0
    }
  ]

  const [selected, setSelected] = useState(0)
  const [anecdotes, setAnecdotes] = useState(anecdotes0)
  const [mostVoted, setMostVoted] = useState(0)
  const getRandomInt = (max) => Math.floor(Math.random() * max)

  const handleSelectorClicks = () => {
    const ranNum = getRandomInt(anecdotes.length)
    setSelected(ranNum)
  }
  

  const handleAnecdotesVotesClicks = () => {
    const copy_anecdotes = [...anecdotes]
    copy_anecdotes[selected] = {
        ...anecdotes[selected],   // copy all existing fields
        votes: anecdotes[selected].votes + 1  // override just votes
      }
    setAnecdotes(copy_anecdotes)
    const mostVotedIndex = copy_anecdotes.reduce((bestIndex, current, currentIndex) => {
      if (current.votes > anecdotes[bestIndex].votes){
      return currentIndex} // if current has more votes than the best so far...
      else {return bestIndex}// return currentIndex
      // otherwise return bestIndex
    }, 0)
    setMostVoted(mostVotedIndex)
  }


  return (
    <div>
      <DisplayAnecdote anecdotes={anecdotes} selected={selected}/>
      <Button onClick={handleSelectorClicks} text='Display another anecdote'/>
      <Button onClick={handleAnecdotesVotesClicks} text='Vote +1' />
      <Header text='Most Voted Anecdote'/>
      <DisplayAnecdote anecdotes={anecdotes} selected={mostVoted}/>
    </div>
  )
}

export default App