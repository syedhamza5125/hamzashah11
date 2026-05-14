export default function Second() {
  return (
    <div>

      <div className="flex justify-between items-start mb-6 mt-5 ml-5">

        <div>
          <button className="flex items-center text-xs text-slate-500 mb-4 hover:text-blue-600">
            <i className="fa-solid fa-arrow-left "></i> Back to Services
          </button>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-teal-50 rounded-xl">
              <span className="text-teal-500 text-2xl">
                <i className="fa-solid fa-stethoscope"></i>
               
              </span>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Harley Street Physio
              </h2>
              <p className="text-slate-500 text-sm">
                32 Harley Street London W1G 9PL - Active Since
              </p>
            </div>

            <div className="flex gap-2 ml-4">
              <button className="px-4 py-2 border rounded-lg text-sm font-medium text-slate-600  hover:bg-green-600 hover:text-white transition">
                Edit Service
              </button>

              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center gap-2 cursor-pointer transition">
                 <i className="fa-solid fa-arrows-rotate"></i>Sync Appointments
              </button>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="text-right">
          <div className="text-4xl font-bold">4.7/5</div>
          <div className="flex text-yellow-400 justify-end my-1">
            ★★★★☆
          </div>
          <p className="text-xs text-slate-400">88 Reviews</p>
        </div>

      </div>

   <div className="flex gap-2 mb-8 ml-5">
  {['Overview', 'Bookings', 'Financials', 'Reviews', 'Audit Trails'].map((tab) => (
    <button
      key={tab}
      className="px-6 py-2 rounded-full text-sm font-medium bg-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white transition"
    >
      {tab}
    </button>
  ))}
</div>

      <div className="bg-rose-50 border border-rose-100 rounded-2xl p-6 flex justify-between items-center mb-8 ml-5">
        <div>
          <h4 className="font-bold text-slate-800">
            EHR Sync Errors - Action May be Needed
          </h4>
          <p className="text-sm text-slate-600">
            6 bookings stuck in pending for more than 4 hours.
          </p>
        </div>

        <button className="bg-rose-500 text-white px-6 py-2 rounded-lg flex items-center gap-2 font-medium cursor-pointer transition">
          <i className="fa-solid fa-arrow-right-from-bracket"></i> View Errors
        </button>
      </div>

    </div>
    
  );
}