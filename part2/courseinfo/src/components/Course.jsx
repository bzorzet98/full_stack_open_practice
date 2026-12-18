const Header = ({name}) => {
  console.log(name)
  return (
    <>
      <h1>{name}</h1>
    </>
  )
}
const SubHeader = ({name}) => {
  console.log(name)
  return (
    <>
      <h2>{name}</h2>
    </>
  )
}
const Content = ({parts}) => {
    console.log('parts:', parts)    
    const course_parts = parts.map((part) => <Part key={part.id} name={part.name} exercises={part.exercises}/>)
    return (
        <>
        {course_parts}
        </>
    )
}


const Part = (part) => {
  return (
    <>
      <p>{part.name} | Number of exercises: {part.exercises}</p>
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

const Course = ({course}) => {
    return (   
        <>
        <SubHeader name={course.name}/>
        <Content parts={course.parts}/>
        <Total course= {course} />
        </>
    )
}

const Courses = ({courses}) => {
    const courses_map = courses.map((course) => {
        return <Course key={course.id} course={course}/>
    })
    console.log(courses_map)
    return (
        <>
        <Header name='Web Development Curriculum'/>
        {courses_map}
        </>
    )
}

export default Courses