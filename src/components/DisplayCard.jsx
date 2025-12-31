
function DisplayCard({ name, email, companyname, website }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Email: {email}</p>
      <p>Company: {companyname}</p>

      <button
        onClick={() => window.open(`https://${website}`, "_blank")}
      >
        View Website
      </button>
    </div>
  );
}

export default DisplayCard;
