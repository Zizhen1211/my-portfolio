import { useState } from 'react'

function Home() {
  const [clicks, setClicks] = useState(0)

  return (
    <main className="p-8 text-center">
      <img
        src={`${import.meta.env.BASE_URL}images/me.jpg`}
        alt="Zizhen Wu"
        className="mx-auto h-40 w-40 rounded-full object-cover"
      />

      <h1 className="mt-6 text-5xl font-bold">
        Zizhen Wu
      </h1>

      <p className="mt-4 text-xl">
        I enjoy digital art and web design.
      </p>

      <button
        type="button"
        onClick={() => setClicks(clicks + 1)}
        className="mt-6 rounded-lg bg-blue-600 px-4 py-2 text-white"
      >
        Clicked {clicks} times
      </button>
    </main>
  )
}

export default Home