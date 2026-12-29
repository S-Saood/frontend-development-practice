import Notes from './components/Notes.jsx'
import React, { useState } from 'react'

function Icon({ name, className = 'size-5' }) {
  const paths = {
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
    plus: <path d="M12 5v14m-7-7h14" />,
    check: <path d="m5 12 4 4L19 6" />,
    trash: <><path d="M3 6h18m-2 0-.9 14H5.9L5 6m3 0V4h8v2m-7 4v6m4-6v6" /></>,
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

function App() {
  const[todo, setTodo] = React.useState([])
  const[inputValue, setInputValue] = React.useState('')
  const[editId, setEditId] = React.useState(null)


function handleAddTodo() {
  if (!inputValue.trim()) return;

  if(editId){
    //update todo

    const updatedTodo = todo.map((item)=>
      item.id === editId 
  ? {...item, text: inputValue}
  : item)

  setTodo(updatedTodo)
  setEditId(null)
  setInputValue("")


  } else {
    //create new todo
const newTodo = {
    id: Date.now(), 
    text: inputValue, 
    completed: false
  }

  setTodo(prevTodos => [...prevTodos, newTodo])
  
  setInputValue("")
  }
  

}



function handleDeleteTodo(id) {
  const filterTodo = todo.filter((item)=> item.id !== id)

  setTodo(filterTodo)
}


function handleEditTodo(item) {
  setEditId(item.id)
  setInputValue(item.text)
}



  return (
    <main className="min-h-screen px-5 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between">
          <a className="flex items-center gap-2.5 text-ink" href="#" aria-label="Daylight home">
            <span className="grid size-10 place-items-center rounded-2xl bg-forest text-white">
              <Icon name="sun" className="size-[21px]" />
            </span>
            <span className="text-lg font-semibold tracking-tight">daylight</span>
          </a>
          <span className="hidden rounded-full border border-line bg-white px-4 py-2 text-sm text-muted sm:inline-flex">
            Your day, at your pace
          </span>
          <span className="grid size-10 place-items-center rounded-full bg-[#e8eee5] text-sm font-semibold text-forest sm:hidden">
            D
          </span>
        </header>

        <section className="mt-12 lg:mt-16">
          <p className="text-sm font-medium text-forest">A fresh start</p>
          <h1 className="mt-3 max-w-xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-5xl">
            Make space for what matters.
          </h1>
          <p className="mt-4 max-w-md text-base leading-7 text-muted">
            A little progress each day adds up. Here’s your plan for today.
          </p>
        </section>

        <Notes 
        setTodo={setTodo}
        todo={todo}
        IconComponent={Icon}
        handleAddTodo={handleAddTodo}
        setInputValue={setInputValue}
        inputValue={inputValue}
        handleDeleteTodo={handleDeleteTodo} 
        handleEditTodo={handleEditTodo}/>

        <p className="pb-6 pt-7 text-center text-xs text-[#a3aaa1]">
          Take a breath. You’re right where you need to be.
        </p>
      </div>
    </main>
  )
}

export default App
