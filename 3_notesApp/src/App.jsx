import {useState} from 'react'

import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const[notes, setNotes]=useState(JSON.parse(localStorage.getItem("notes")))


  function deleteNote(id) {
    console.log(id)
  }


  return (
    <div className="min-h-screen bg-slate-950">

      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

          <h1 className="text-xl font-bold text-white">
            Notes<span className="text-lime-400">App</span>
          </h1>

          {/* <span className="text-sm text-slate-500">
            React Practice
          </span> */}

        </div>
      </nav>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 py-10">

        <div className="mb-10">
          <h2 className="text-3xl font-bold text-white">
            Your Notes
          </h2>

          <p className="text-slate-400 mt-2">
            Create, manage and organize your notes.
          </p>
        </div>

        {/* Form + List */}
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8">

          {/* Form */}
          <div>
            <NoteForm 
            setNotes={setNotes}
            notes={notes}/>
          </div>

          {/* List */}
          <div>
            <NoteList 
            notes={notes}
            deleteNote={deleteNote}
            />
          </div>

        </div>

      </main>

    </div>
  );
}

export default App;