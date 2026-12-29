function NoteCard({val, deleteNote, index}) {

  


  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition">

      <div className="flex items-start justify-between gap-4">

        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-white truncate">
            {val.title}
          </h3>

          <p className="text-sm text-slate-400 mt-2 leading-6">
            {val.description}
          </p>
        </div>

        {/* Delete */}
        <button
        onClick={()=> deleteNote(index)}
          className="shrink-0 w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition"
          title="Delete note"
        >
          ✕
        </button>

      </div>

      <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-800">
        <span className="text-xs text-slate-500">
          Today
        </span>

        <button className="text-sm text-lime-400 hover:text-lime-300 font-medium">
          Edit
        </button>
      </div>

    </div>
  );
}

export default NoteCard;