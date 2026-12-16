function Card() {
  const title = "My Art Project";
  const description = "I made a digital painting using Procreate.";
  const emoji = "🎨";

  return (
    <div className="rounded-xl border p-4">
      <span className="text-5xl">{emoji}</span>
      <h3 className="text-xl font-bold">{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default Card;