import"./Skills.css"
function Skill({name,prog}) {
  return (
    <>
      <div className="progress mt-4">
        <span className="label">{name}</span>
        <div className="bar">
          <div className="fill" style={{width: prog}}></div>
        </div>
      </div>
    </>
  );
}
export default Skill;
