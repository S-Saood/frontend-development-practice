import Search from './Search.jsx'

function Notes({ IconComponent, setTodo, todo, handleAddTodo, setInputValue, inputValue, handleDeleteTodo, handleEditTodo }) {
  return (
    <section className="mt-10 rounded-[28px] border border-line bg-white p-5 shadow-[0_14px_45px_-30px_rgba(36,52,41,0.18)] sm:mt-12 sm:p-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-ink">Your tasks</h2>
          <p className="mt-1 text-sm text-muted">Keep it simple. One thing at a time.</p>
        </div>
        <div className="flex gap-1 overflow-x-auto rounded-xl bg-[#f5f6f3] p-1" aria-label="Task filters">
          <button type="button" className="shrink-0 rounded-lg bg-white px-3 py-2 text-xs font-medium text-ink shadow-sm sm:px-3.5">
            All tasks
          </button>
          <button type="button" className="shrink-0 rounded-lg px-3 py-2 text-xs font-medium text-muted sm:px-3.5">
            In progress
          </button>
          <button type="button" className="shrink-0 rounded-lg px-3 py-2 text-xs font-medium text-muted sm:px-3.5">
            Completed
          </button>
        </div>
      </div>

      <Search IconComponent={IconComponent}
      setTodo={setTodo}
      todo={todo}
      handleAddTodo={handleAddTodo}
      setInputValue={setInputValue} 
      inputValue={inputValue}
      />

      <div className="mt-5 divide-y divide-[#eff1ed]">

  {todo.map((item) => (
    <div key={item.id} className="flex items-center justify-between gap-3 py-4">

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          className="h-5 w-5 shrink-0 rounded border-line text-forest focus:ring-forest"
        />

        <span className={`text-sm ${item.completed ? 'text-muted line-through' : 'text-ink'}`}>
          {item.text}
        </span>
      </div>

      {/* Edit and Delete buttons */}
      <div className="flex items-center gap-2">

        <button
  type="button"
  onClick={() => handleEditTodo(item)}
  className="rounded-lg px-3 py-2 text-sm font-medium text-forest hover:bg-[#f5f6f3]"
>
  Edit
</button>

        <button
          type="button"
          onClick={() => handleDeleteTodo(item.id)}
          className="rounded-lg p-2 text-muted transition-colors hover:bg-[#fbefec] hover:text-[#b65d4d]"
          aria-label={`Delete ${item.text}`}
        >
          <IconComponent name="trash" className="size-4" />
        </button>

      </div>
    </div>
  ))}

</div>
    </section>
  )
}

export default Notes
