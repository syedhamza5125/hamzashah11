export function Cards() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* 1 */}
        <div className="bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">
          <div className="p-4 border-b border-blue-100 font-semibold text-gray-700">
            Submitted by Clinic
          </div>

          <div className="p-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span >Clinic Name</span>
              <span className="text-gray-500">Northgate Dermatology</span>
            </div>

            <div className="flex justify-between">
              <span >Address</span>
              <span className="text-gray-500">12 London, UK</span>
            </div>

            <div className="flex justify-between">
              <span >Provider Type</span>
              <span className="text-gray-500">Independent clinic</span>
            </div>

            <div className="flex justify-between">
              <span >CQC Rating</span>
              <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                Good
              </span>
            </div>

            <div className="flex justify-between">
              <span>Manager</span>
              <span className="text-gray-500">Dr. Sarah Ahmad</span>
            </div>
          </div>
        </div>

        {/* 2 */}
        <div className="bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">
          <div className="p-4 border-b border-blue-100 font-semibold text-gray-700">
            CQC Live Recorded API
          </div>

          <div className="p-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span >Registered Name</span>
              <span className="text-gray-500"> Northgate Dermatology</span>
            </div>

            <div className="flex justify-between">
              <span>Address</span>
              <span className="text-gray-500">12 London, UK</span>
            </div>

            <div className="flex justify-between">
              <span >CQC Status</span>
              <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                Active
              </span>
            </div>

            <div className="flex justify-between">
              <span >CQC Rating</span>
              <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                Good
              </span>
            </div>
             <div className="flex justify-between">
              <span>Provider Type</span>
              <span className="text-gray-500">Independent Clinic</span>
            </div>
          </div>
        </div>

        {/* 3 */}
        <div className="bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">
          <div className="p-4 border-b border-blue-100 font-semibold text-gray-700">
            Match Confidence
          </div>

          <div className="p-6 space-y-4">

            {/* Progress 1 */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Overall</span>
                <span>85%</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div className="bg-blue-600 h-2 rounded-full w-[85%]"></div>
              </div>
            </div>

            {/* Progress 2 */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Name</span>
                <span>85%</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div className="bg-blue-600 h-2 rounded-full w-[85%]"></div>
              </div>
            </div>

            {/* Progress 3 */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Address</span>
                <span>85%</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div className="bg-blue-600 h-2 rounded-full w-[85%]"></div>
              </div>
            </div>

          </div>
        </div>

        {/* 4 */}
        <div className="bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">
          <div className="p-4 border-b border-blue-100 font-semibold text-gray-700">
            Cancellation Policy
          </div>

          <div className="p-4 space-y-3 text-sm">

            <div className="flex justify-between">
              <span >&gt;48 hours</span>
              <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                100%
              </span>
            </div>

            <div className="flex justify-between">
              <span >&gt;24 hours</span>
              <span className="px-3 py-1 text-xs bg-orange-100 text-orange-700 rounded-full">
                80%
              </span>
            </div>

            <div className="flex justify-between">
              <span >0-12 hours</span>
              <span className="px-3 py-1 text-xs bg-pink-100 text-pink-700 rounded-full">
                0%
              </span>
            </div>

          </div>
        </div>

        {/* 5 */}
        <div className="md:col-span-2 bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">

          <div className="p-4 border-b border-blue-100 font-semibold text-gray-700">
            Admin Notes (Internal Only)
          </div>

          <div className="p-4">
            <textarea
              className="w-full h-32 p-4 rounded-xl border border-blue-100"
              placeholder="Type Details"
            />
          </div>

        </div>

      </div>
    </div>
  );
}