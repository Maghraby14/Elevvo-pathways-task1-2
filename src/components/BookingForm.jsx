

export default function BookingForm({handleBokking}) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-black/60 text-white px-6">
    <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg w-full max-w-md">
    <h1 className="text-4xl font-bold mb-6 text-center text-yellow-400">Book a Table</h1>

    <form className="flex flex-col gap-4">
      <div className="flex flex-col">
        <label className="mb-1 text-sm text-gray-200">Name</label>
        <input
        
          type="text"
          placeholder="Enter your name"
          className="p-2 rounded-md bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>
      <div className="flex flex-col">
      <label className="mb-1 text-sm text-gray-200">Email</label>
        <input
          type="text"
          placeholder="Enter your Eamil"
          className="p-2 rounded-md bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-1 text-sm text-gray-200">Date</label>
        <input
          type="date"
          className="p-2 rounded-md bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-1 text-sm text-gray-200">Time</label>
        <input
          type="time"
          className="p-2 rounded-md bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-1 text-sm text-gray-200">Number of Guests</label>
        <input
          type="number"
          min={1}
          max={20}
          placeholder="1 - 20"
          className="p-2 rounded-md bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      <button
        type="button"
        onClick={handleBokking}
        className="mt-4 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-lg transition-all"
      >
        Confirm Booking
      </button>
    </form>
  </div>
</div>
  )
}
