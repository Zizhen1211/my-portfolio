function InterestCard() {
  const title = "Digital Art";
  const emoji = "🎨";
  const description = "I like drawing characters on my iPad with Procreate.";
  const rating = "10/10";

  return (
    <div className="rounded-xl border p-4">
      <span className="text-5xl">{emoji}</span>
      <h3 className="text-xl font-bold">{title}</h3>
      <p>{description}</p>
      <p>My rating: {rating}</p>
    </div>
  );
}

export default InterestCard;