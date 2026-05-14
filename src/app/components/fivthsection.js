export default function Five() {

  // Table Data
  const bookings = [
    ["Completed", "bg-emerald-500"],
    ["Cancelled", "bg-rose-500"],
    ["EHR sync error", "bg-orange-500"],
  ];

  return (

    // Main Container
    <div className="bg-slate-50 p-4">

      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-end mb-6">

        {/* Title */}
        <h2 className="text-2xl font-bold text-slate-800">
          Recent Bookings
        </h2>

        {/* Right Side Inputs */}
        <div className="flex gap-4">

          {/* ===== Search Input ===== */}
          <div>

            <label className="block mb-1 text-sm">
              Search Appointment
            </label>

            <div className="relative">

              <input
                type="text"
                className="w-72 p-2.5 pr-10 border border-slate-200 rounded-xl text-sm outline-none"
                placeholder="Search..."
              />

              {/* Search Icon */}
              <i className="fa-solid fa-magnifying-glass absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400"></i>

            </div>
          </div>

          {/* ===== Filter ===== */}
          <div>

            <label className="block mb-1 text-sm">
              Filter By
            </label>

            <select className="w-36 p-2.5 border border-slate-200 rounded-xl text-sm outline-none">

              <option>All</option>
              <option>Completed</option>
              <option>Cancelled</option>

            </select>

          </div>

        </div>

      </div>

      {/* ================= TABLE ================= */}
      <div className="overflow-x-auto">

        <table className="w-full border-collapse">

          {/* ===== Table Head ===== */}
          <thead>

            <tr className="text-xs uppercase text-slate-700">

              {[
                "Booking Ref",
                "Service",
                "Patient",
                "Your Share",
                "Amount",
                "Status",
                "Actions",
              ].map((head) => (

                <th
                  key={head}
                  className="p-4 text-center border-b border-slate-300"
                >
                  {head}
                </th>

              ))}

            </tr>

          </thead>

          {/* ===== Table Body ===== */}
          <tbody>

            {bookings.map(([status, color], i) => (

              <tr
                key={i}
                className="hover:bg-slate-100 transition"
              >

                {/* Booking Ref */}
                <td className="p-5 border-b border-slate-200">
                  AKFA#12311
                </td>

                {/* Service */}
                <td className="p-5 border-b border-slate-200">

                  <h4 className="font-bold text-sm text-slate-800">
                    Sports Inquiry
                  </h4>

                  <p className="text-xs text-slate-400">
                    Assessment
                  </p>

                </td>

                {/* Patient */}
                <td className="p-5 text-center border-b border-slate-200">
                  P. Williams
                </td>

                {/* Share */}
                <td className="p-5 text-center border-b border-slate-200">
                  +£5,550
                </td>

                {/* Amount */}
                <td className="p-5 text-center border-b border-slate-200">
                  +£32
                </td>

                {/* Status */}
                <td className="p-5 text-center border-b border-slate-200">

                  <span
                    className={`${color} text-white px-4 py-1 rounded-full text-xs`}
                  >
                    {status}
                  </span>

                </td>

                {/* Action */}
                <td className="p-5 text-right border-b border-slate-200">

                  <button>
                    <i className="fa-regular fa-eye text-slate-400 hover:text-blue-500 transition"></i>
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}