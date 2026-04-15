export default function Dashboard() {
  return (
    <div className="container mt-4">
      <h2 style={{ color: "#38bdf8" }}>Analyste BI Dashboard</h2>

      <div className="row">
        <div className="col-md-4">
          <div className="w-card">Production KPI</div>
        </div>
        <div className="col-md-4">
          <div className="w-card">Quality KPI</div>
        </div>
        <div className="col-md-4">
          <div className="w-card">Alerts</div>
        </div>
      </div>
    </div>
  );
}