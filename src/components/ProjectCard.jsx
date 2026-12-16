function ProjectCard(props) {
  return (
    <div className="rounded-lg border p-4">
      <img
        src={`${import.meta.env.BASE_URL}${props.image}`}
        alt={props.title}
        className="w-full h-48 object-cover rounded-lg"
      />

      <h3 className="text-xl font-bold mt-3">
        {props.title}
      </h3>

      <p className="mt-2">{props.description}</p>

      <a
        href={props.link}
        className="mt-3 inline-block text-blue-400 underline"
      >
        View project
      </a>
    </div>
  )
}

export default ProjectCard