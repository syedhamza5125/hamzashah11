export default function Fours() {
  const bookings = [
    {
      service: "Teeth Whitening",
      sub: "Sarah Mitchel",
      Date: "2/5/2020 06:24 AM",
      patient: "+£5,553",
      share: "+£5,550",
      status: "Completed",
      color: "bg-emerald-500",
    },
    {
      service: "Teeth Whitening",
    sub: "Sarah Mitchel",
      Date: "2/5/2020 06:24 AM",
      patient: "+£5,553",
      share: "+£5,550",
      status: "Completed",
      color: "bg-emerald-500",
    },
    {
      service: "Teeth Whitening",
         sub: "Sarah Mitchel",
      Date: "2/5/2020 06:24 AM",
      patient: "+£5,553",
      share: "+£5,550",
      status: "Completed",
      color: "bg-emerald-500",
    },
  ];

  return (
    <div className="bg-[#F8FAFC] p-4">

      {/* HEADER */}
      <div className="flex justify-between items-end mb-6">
        <h2 className="font-bold text-2xl text-slate-800">Recent Bookings</h2>

        <div className="flex gap-4">

          {/* SEARCH */}
          <div className="relative">
            <label className="text-sm text-slate-600 mb-1 block">
              Search Appointment
            </label>

            <input
              className="border border-slate-200 p-2.5 rounded-xl text-sm w-72 outline-none bg-white pr-10"
              placeholder=""
            />
            <i className="fa-solid fa-magnifying-glass absolute left-1 top-1/2 text-slate-900 text-sm cursor-pointer transition"></i>
          </div>
         <div className="w-36">
           <label className="text-sm text-slate-600 mb-1 block">
             Filter
                </label>

           <div className="relative">

             <select className="border border-slate-200 p-2.5 rounded-xl text-sm bg-white w-full appearance-none pr-8">
               <option>All</option>
               </select>

                <i className="fa-solid fa-chevron-down absolute right-2 top-2 -translate-y-1/2 text-slate-800 text-sm pointer-events-none cursor-pointer transition"></i>

              </div>
              </div>
          {/*Filter date*/}
          <div className="w-36">
           <label className="text-sm text-slate-600 mb-1 block">
             Filter by Date
                </label>

           <div className="relative">

             <select className="border border-slate-200 p-2.5 rounded-xl text-sm bg-white w-full appearance-none pr-8">
               <option>12-12january</option>
               </select>

                <i className="fa-solid fa-chevron-down absolute right-2 top-2 -translate-y-1/2 text-slate-800 text-sm pointer-events-none cursor-pointer transition"></i>

              </div>
              </div>

        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full">

          {/* HEADER */}
          <thead className="text-left text-slate-500 text-xs uppercase border-b border-slate-200">
            <tr>
              <th className="px-6 py-3">Service</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3 text-center">Patient Paid</th>
              <th className="px-6 py-3 text-center">Your Share</th>
              <th className="px-6 py-3 text-center">Status</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody className="divide-y divide-slate-200">

            {bookings.map((item, i) => (
              <tr key={i} className="hover:bg-slate-50 transition">

                <td className="px-6 py-5 text-slate-700 font-medium">
                  {item.service}
                  <div className="text-[11px] text-slate-400 font-medium">{item.sub}</div>
                </td>

                <td className="px-6 py-5 text-slate-600 text-sm">
                  {item.Date}
                </td>

                <td className="px-6 py-5 text-center font-semibold text-slate-800">
                  {item.patient}
                </td>

                <td className="px-6 py-5 text-center font-semibold text-slate-800">
                  {item.share}
                </td>

                <td className="px-6 py-5 text-center">
                  <span className={`${item.color} text-white px-4 py-1 rounded-full text-xs font-bold`}>
                    {item.status}
                  </span>
                </td>

                <td className="px-6 py-5 text-right">
                  <button className="text-slate-400 hover:text-blue-500">
                    <i className="fa-regular fa-eye"></i>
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