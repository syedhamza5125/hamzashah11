export default function Service() {
  return (
    <div className="p-8 bg-gray-50  font-sans">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">

        {/* Left */}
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
              <h1 className="text-2xl font-bold text-gray-800">
                Harley Street Physio
              </h1>

              <p className="text-gray-500 text-sm">
                32 Harley Street London W1G 9PL - Active Since :
                <span className="text-blue-600"> Mar 2026</span>
              </p>
            </div>

          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">

          <button className="px-10 py-2 bg-pink-500 text-white rounded-3xl">
            Reject
          </button>

          <button className="px-4  bg-blue-600 text-white rounded-3xl flex items-center ">
           <i className="fa-regular fa-note-sticky"></i>Approve Application
          </button>

        </div>

      </div>

    </div>
  );
}