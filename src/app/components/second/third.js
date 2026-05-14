export default function Thirds(){
    return(
       <div className="flex gap-2 mb-8 ml-5 mt-30 ">
  {['All(7)', 'Matched(3)', 'Partail(2)', 'NO Match(2)', 'pending','Awaiting Response',' Approved','Rejected'].map((tab) => (
    <button
      key={tab}
      className="px-6 py-2 rounded-full text-sm font-medium bg-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white transition"
    >
      {tab}
    </button>
  ))}
</div>
    );
}