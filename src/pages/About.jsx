function About() {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">About Me</h2>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-lg border p-6">
          <h3 className="text-xl font-bold">Art</h3>
          <p className="mt-2">
            I enjoy drawing characters and creating digital art.
          </p>
        </div>

        <div className="rounded-lg border p-6">
          <h3 className="text-xl font-bold">Web Design</h3>
          <p className="mt-2">
            I am learning HTML, CSS, JavaScript, and React.
          </p>
        </div>

        <div className="rounded-lg border p-6">
          <h3 className="text-xl font-bold">My Goal</h3>
          <p className="mt-2">
            I want to design game characters and environments.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About