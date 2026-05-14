export default function Seconds() {

  // Cards Data
  const cards = [
    {
      title: "Patient Payments",
      amount: "+£5,550",
      icon: "fa-regular fa-credit-card",
    },
    {
      title: "Refund Issued",
      amount: "-£1,122",
      icon: "fa-solid fa-arrow-rotate-left",
    },
    {
      title: "Commission",
      amount: "-£2,113",
      icon: "fa-regular fa-camera",
    },
    {
      title: "Cancelation Costs",
      amount: "£2,113",
      icon: "fa-regular fa-calendar-xmark",
      green: true,
    },
  ];

  return (

    <div className="flex gap-3 mb-8 ml-5 mt-10 overflow-x-auto">

      {cards.map((item, i) => (

        <div
          key={i}
          className="min-w-[250px] bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center"
        >

          {/* Left Side */}
          <div>

            <p
              className={`text-xs ${
                item.green ? "text-gray-400" : "text-gray-800"
              }`}
            >
              {item.title}
            </p>

            <p
              className={`text-lg font-bold ${
                item.green ? "text-emerald-600" : ""
              }`}
            >
              {item.amount}
            </p>

          </div>

          {/* Icon */}
          <div className="p-2 rounded-full bg-blue-600 text-white text-sm">

            <i className={item.icon}></i>

          </div>

        </div>

      ))}

    </div>
  );
}