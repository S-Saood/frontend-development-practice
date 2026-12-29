

function Search({ IconComponent, setTodo, todo, handleAddTodo, setInputValue, inputValue }) {

  
  return (
    <div className="mt-7 flex gap-2 rounded-2xl border border-line bg-[#fbfcfa] p-2 focus-within:border-forest/40 focus-within:ring-4 focus-within:ring-forest/5">
      <label className="sr-only" htmlFor="new-task">Add a task</label>
      <input
        onChange={(e)=> setInputValue(e.target.value)}
        value={inputValue}
        id="new-task"
        placeholder="What would you like to get done?"
        className="min-w-0 flex-1 bg-transparent px-3 text-sm text-ink outline-none placeholder:text-[#a3aaa1]"
      />
      <button
      onClick={handleAddTodo}
        type="button"
        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#365642] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        <IconComponent name="plus" className="size-4" />
        <span className="hidden sm:inline">Add task</span>
        <span className="sm:hidden">Add</span>
      </button>
    </div>
  )
}

export default Search
