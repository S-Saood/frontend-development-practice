import NoteCard from "./NoteCard";

function NoteList({notes, deleteNote}) {
  return (
    <div>

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-semibold text-white">
            My Notes
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            {notes.length} notes
          </p>
        </div>

        <button className="text-sm text-lime-400 hover:text-lime-300">
          {notes.length >= 1 ? "Clear All" : " " }
        </button>
      </div>

      {/* Notes */}
      <div className="space-y-4">
        {notes.map((val, index)=>(
          <NoteCard 
          val={val}
          key={index}
          index={index}
          deleteNote={deleteNote}
          />
        ))}
        
        
      </div>

    </div>
  );
}

export default NoteList;