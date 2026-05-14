import './sidebar.css';

export default function Sidebar() {
  return (
      <div className="w-64 h-screen bg-white text-gray-800 flex flex-col pt-8 pb-6 px-4 shadow-lg border-r border-gray-200 rounded-lg mt-16">

      {/* Top Logo / Name */}
      <div className="mb-10 flex items-center gap-3">

        <img
          src="/logos.jpg"
          alt=""
          className="w-10 h-10 object-contain"
        />

        <h1 className="text-xl font-bold tracking-wide text-gray-900">
          EVERYCLINIC
        </h1>

      </div>

      {/* Navigation */}
      <nav className="flex flex-col ">
        <p className="text-gray-400 text-sm ">
          OVERVIEW
        </p>

        <a className="p-3 rounded-lg hover:bg-blue-600 hover:text-white transition">
          <i className="fa-regular fa-house"></i>
          Dashboard
        </a>
      </nav>

      {/* CLINIC */}
      <nav className="flex flex-col">
        <p className="text-gray-400 text-sm ">
          CLINIC
        </p>

        <a className="p-3 rounded-lg hover:bg-blue-600 hover:text-white transition">
          <i className="fa-solid fa-rocket"></i>
          Onboarding
        </a>

        <a className="p-3 rounded-lg hover:bg-blue-600 hover:text-white transition">
          <i className="fa-solid fa-gear"></i>
          Clinic Management
        </a>

        <a className="p-3 rounded-lg hover:bg-blue-600 hover:text-white transition">
          <i className="fa-solid fa-key"></i>
          CQC Verification
        </a>
      </nav>

      {/* USERS */}
      <nav className="flex flex-col ">
        <p className="text-gray-400 text-sm">
          USERS
        </p>

        <a className="p-3 rounded-lg hover:bg-blue-600 hover:text-white transition">
          <i className="fa-solid fa-user-large"></i>
          Patients
        </a>
      </nav>

      {/* FINANCE */}
      <nav className="flex flex-col ">
        <p className="text-gray-400 text-sm ">
          FINANCE
        </p>

        <a className="p-3 rounded-lg hover:bg-blue-600 hover:text-white transition">
          <i className="fa-regular fa-credit-card"></i>
          Payments
        </a>
      </nav>
     <button className="mt-8 ml-10 flex items-center gap-1 px-1 py-2 w-30 border border-red-500 text-red-600 rounded-lg hover:bg-red-50 cursor-pointer transition">
  <i className="fa-solid fa-arrow-right-from-bracket text-red-600"></i>
  Logout
</button>
    </div>
  );
}