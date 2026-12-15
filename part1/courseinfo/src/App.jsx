const Header = (props) => {
  console.log(props)
  return (
    <>
      <h1>{props.header}</h1>
    </>
  )
}

const Part = (props) => {
  console.log(props)
  return (
    <>
      <p>{props.name} | Number of exercises: {props.exercises}</p>
    </>
  )
}
const Content = (props) => {
  console.log(props)
  return (
    <>
      <Part name={props.array_parts[0].name} exercises={props.array_parts[0].exercises}/>
      <Part name={props.array_parts[1].name} exercises={props.array_parts[1].exercises}/>
      <Part name={props.array_parts[2].name} exercises={props.array_parts[2].exercises}/>
    </>
  )
}

const Total = (props) => {
  console.log(props)
  
  return (
    <>
      <p>Total number of exercises: {props.total}</p>
    </>
  )
}

const App = () => {
  const course = 'Half Stack application development'
  const parts = [
    {name: 'Fundamentals of React' , exercises: 10},
    {name: 'Using props to pass data' , exercises: 7},
    {name: 'State of a component' , exercises: 14},
  ]
  const sumExercises = (sum, n) => sum + n.exercises
  console.log(sumExercises(0, parts[0]))
  const total = parts.reduce(sumExercises, 0)
  /// parts.reduce(....) is a method call which means wal through every item in parts.
  /// (sum,n) => is the callback functions the function which runs in each item 
  /// (sum,n) => is the callback functions the function which runs in each item 
  /// (sum,n) => is the callback functions the function which runs in each item 
  return (
    <>
      <Header header={course}/>
      <Content array_parts={parts}/>
      <Total total= {total} />
    </>
  )
}

export default App