function BulbToggle({setToggle, toggle}) {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">

          {/* Heading */}
          <div className="text-center mb-10">
            <p className="text-sm text-slate-400 uppercase tracking-widest">
              React Practice
            </p>

            <h1 className="text-3xl font-bold text-white mt-2">
            Bulb Toggle
            </h1>
          </div>

          {/* Bulb */}
          <div className="flex flex-col items-center">

            <div className="relative">
              {/* Bulb Glow */}
            <div className={`absolute inset-0 rounded-full blur-2xl 
            ${toggle ? "bg-yellow-400/100" : "bg-transparent"}`} />

              {/* Bulb */}
              <div className="relative w-32 h-32 rounded-full bg-slate-700 border-4 border-slate-600 flex items-center justify-center">
                <span className="text-6xl">
                  💡
                </span>
              </div>
            </div>

            {/* Bulb Base */}
          <div className="w-16 h-5 bg-slate-600 rounded-b-lg mt-2" />

            <div className="w-10 h-3 bg-slate-700 rounded-b-md" />
          </div>


          {/* Status */}
          <div className="text-center mt-8">
            <p className="text-white font-semibold text-lg">
              {toggle ? "Bulb is ON" : "Bulb is OFF"  } 
            </p>

            <p className="text-slate-500 text-sm mt-1">
              Turn the light on or off
            </p>
          </div>

          {/* Toggle Button */}
          <button
          onClick={()=> setToggle(!toggle)}
            className="w-full mt-8 h-12 rounded-xl bg-lime-400 text-slate-950 font-semibold hover:bg-lime-300 transition"
          >
            {toggle ? "Turn OF" : "Turn ON"  }
          </button>

        </div>
      </div>
    </div>
  );
}

export default BulbToggle;