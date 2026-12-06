// The small label + big title at the top of each section
export default function SectionHead({ num, kicker, title }) {
  return (
    <header className="section-head reveal">
      <span className="kicker"><span className="num">{num}</span>{kicker}</span>
      <h2>{title}</h2>
    </header>
  );
}
