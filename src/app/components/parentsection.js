export default function Navbar() {
  return (
    <div className="w-full bg-white px-6 py-4 flex items-center justify-between border-b border-gray-100 shadow-sm rounded-lg ">
      
      <h1 className="text-2xl font-bold text-gray-800 ml-2">
        Appointments
      </h1>

      <div className="flex items-center gap-5 ml-130">
        <i className="fa-regular fa-bell cursor-pointer transition"></i>
        <i className="fa-solid fa-gear cursor-pointer transition"></i>
      </div>
<div className="flex items-center gap-3 ml-10">
          <div className="text-right">
            <p className="text-sm font-bold">Michael Chen</p>
            <p className="text-xs text-slate-500">Practice Manager</p>
          </div>
          <div className="w-10 h-10 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-bold ml-5">
            MC
          </div>
        </div>
    </div>
  );
}