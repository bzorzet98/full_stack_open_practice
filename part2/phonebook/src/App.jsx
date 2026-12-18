import { useState } from 'react'

const PersonComponent = ({person}) => {
  return (
      <li>{person.name} | {person.phone}</li>
      )
}

const Persons = ({filteredPersons}) => {
      return (
      <div><h2>Numbers</h2>
      <ul>
        {filteredPersons.map(person => <PersonComponent key={person.id} person={person}/>)}
      </ul></div>)
}
const FilterComponent = ({searchName, handleSearchName}) => {
  return (
      <div>
        Search name: <input value={searchName} onChange={handleSearchName}/>
      </div>
    )
  }

const PersonForm = ({addNewPerson, newName, newPhone, handleNewName, handleNewPhone}) => {
  return (
    <div>
    <h2>New Person</h2>
    <form onSubmit={addNewPerson}>
        <div>
          name: <input value={newName} onChange={handleNewName}/>
          phone: <input value={newPhone} onChange={handleNewPhone}/>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
    </form>
    </div>
      )
}
const App = () => {

  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', phone: '040-123456', id: 1 },
    { name: 'Ada Lovelace', phone: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', phone: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', phone: '39-23-6423122', id: 4 }
  ]) 

  const [newName, setNewName] = useState('')
  const [newPhone, setNewPhone] = useState('')
  const [searchName, setSearchName] = useState('')
  const filteredPersons = searchName === ''
  ? persons
  : persons.filter(p => p.name.toLowerCase().includes(searchName.toLowerCase()))


  const addNewPerson = (event) => {
    event.preventDefault()
    const exists = persons.find(p => p.name.toLowerCase() === newName.toLowerCase())
    if (! exists){
      const new_id = Math.max(...persons.map(p => p.id)) + 1 //persons[persons.length-1].id +1
      const personObject = {
                            id: new_id,
                            name: newName,
                            phone:newPhone
                          }
      setPersons(persons.concat(personObject))
      setNewName('')
      setNewPhone('')
    }
    else {
      alert(`${newName} is already added to phonebook`);
    }
  }

  const handleNewName = (event) => {
    setNewName(event.target.value)
  }
  const handleNewPhone = (event) => {
    setNewPhone(event.target.value)
  }
  const handleSearchName = (event) => {
    setSearchName(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <PersonForm addNewPerson={addNewPerson} newName={newName} newPhone={newPhone} handleNewName={handleNewName} handleNewPhone={handleNewPhone} />
      <FilterComponent searchName={searchName} handleSearchName={handleSearchName}/>
      <Persons filteredPersons={filteredPersons}/>
    </div>
  )
}

export default App