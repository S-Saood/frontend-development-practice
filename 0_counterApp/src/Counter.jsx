function Counter({setCount, count}) {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">

          {/* Heading */}
          <div className="text-center mb-8">
            <p className="text-sm text-slate-400 uppercase tracking-widest">
              React Practice
            </p>

            <h1 className="text-3xl font-bold text-white mt-2">
              Counter App
            </h1>
          </div>

          {/* Counter Display */}
          <div className="flex items-center justify-center mb-8">
            <div className="w-40 h-40 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
              <span className="text-6xl font-bold text-lime-400">
                {count}
              </span>
            </div>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-3 gap-3">
            <button
            onClick={()=> setCount(count -1)}
            className="h-12 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-semibold hover:bg-red-500/20 transition">
              −
            </button>

            <button 
            onClick={()=> setCount(0)}
            className="h-12 rounded-xl bg-slate-800 border border-slate-700 text-white font-semibold hover:bg-slate-700 transition">
              Reset
            </button>

            <button
            onClick={()=> setCount(count + 1)}
            className="h-12 rounded-xl bg-lime-400 text-slate-950 font-semibold hover:bg-lime-300 transition">
              +
            </button>
          </div>

          {/* Status */}
          <p className="text-center text-sm text-slate-500 mt-6">
            Click the buttons to change the count
          </p>

        </div>
      </div>
    </div>
  );
}

export default Counter;