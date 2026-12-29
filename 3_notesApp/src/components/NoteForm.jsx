import {useState} from "react"

function NoteForm({setNotes, notes}) {

  const[input, setInput] = useState({
    title: "",
    description: ""
  })


  function handleChange(e) {
    setInput((prev =>({
      ...prev, 
      [e.target.name]: e.target.value
    })))
  }




  function handleSubmit(e) {
    e.preventDefault()

    let arr = [...notes, input]
    setNotes(arr)

    localStorage.setItem("notes", JSON.stringify(arr))
    

    setInput({
      title: "",
      description: ""
    })
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <h2 className="text-xl font-semibold text-white mb-5">
        Create a Note
      </h2>

      <form 
      onSubmit={handleSubmit}
      className="space-y-4">

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Title
          </label>

          <input
            onChange={handleChange}
            value={input.title}
            name="title"
            type="text"
            placeholder="Enter note title..."
            className="w-full h-11 px-4 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 outline-none focus:border-lime-400 transition"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Description
          </label>

          <textarea
          onChange={handleChange}
          value={input.description}
          name="description"
            rows="5"
            placeholder="Write your note..."
            className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 outline-none resize-none focus:border-lime-400 transition"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full h-11 rounded-xl bg-lime-400 text-slate-950 font-semibold hover:bg-lime-300 transition"
        >
          Add Note
        </button>

      </form>
    </div>
  );
}

export default NoteForm;