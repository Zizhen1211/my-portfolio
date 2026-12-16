import { useState } from 'react'

function Home() {
  const [clicks, setClicks] = useState(0)

  return (
    <div className="p-8">
      <img
        src="/images/me.jpg"
        alt="Zizhen Wu"
        className="w-40 h-40 rounded-full object-cover mx-auto"
      />

      <h1 className="text-5xl font-bold">Zizhen Wu</h1>

      <p className="text-xl">
        I enjoy digital art and web design.
      </p>

      <button
        onClick={() => setClicks(clicks + 1)}
        className="mt-6 rounded-lg bg-blue-600 text-white px-4 py-2"
      >
        Clicked {clicks} times
      </button>
    </div>
  )
}

export default Home