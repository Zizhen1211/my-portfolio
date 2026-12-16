function AboutMeCard() {
  const name = "Zizhen Wu";
  const emoji = "😊";
  const bio = "I am a high school student. I enjoy art and web design.";
  const funFact = "I have been drawing since I was four.";

  return (
    <div className="rounded-xl border p-4">
      <span className="text-5xl">{emoji}</span>
      <h3 className="text-xl font-bold">{name}</h3>
      <p>{bio}</p>
      <p>Fun fact: {funFact}</p>
    </div>
  );
}

export default AboutMeCard;