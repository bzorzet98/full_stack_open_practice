const Header = ({course}) => {
  console.log(course)
  return (
    <>
      <h1>{course.name}</h1>
    </>
  )
}

const Part = (part) => {
  console.log(part)
  return (
    <>
      <p>{part.name} | Number of exercises: {part.exercises}</p>
    </>
  )
}
const Content = ({course}) => {
  console.log(course)
  const course_parts = course.parts.map((part, index) => <Part key={index} name={part.name} exercises={part.exercises}/>)
  return (
    <>
    {course_parts}
    </>
  )
}

const Total = ({course}) => {
  console.log(course)
  
  const sumExercises = (sum, n) => sum + n.exercises
  const total = course.parts.reduce(sumExercises, 0)
  return (
    <>
      <p>Total number of exercises: {total}</p>
    </>
  )
}

const App = () => {
  const course = {
    name:'Half Stack application development',
    parts : [
            {name: 'Fundamentals of React' , exercises: 10},
            {name: 'Using props to pass data' , exercises: 7},
            {name: 'State of a component' , exercises: 14},
            ]
          }
  return (
    <>
      <Header course={course}/>
      <Content course={course}/>
      <Total course= {course} />
    </>
  )
}
export default App