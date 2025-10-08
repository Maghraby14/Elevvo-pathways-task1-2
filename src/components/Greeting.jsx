
export default function Greeting({onclick}) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-white bg-black/50 transition-all">
    <h1 className="text-5xl font-bold mb-4 ">Welcome to Nile Bites</h1>
    <p className="text-lg max-w-md text-center">
      Experience authentic Egyptian flavors and Mediterranean-inspired
      dishes in a cozy atmosphere.
    </p>
    <button className="mt-6 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-lg" onClick={onclick}>
      Book a Table
    </button>
  </div>
  )
}
