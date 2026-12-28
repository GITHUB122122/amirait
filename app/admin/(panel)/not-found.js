export default function NotFound() {
  return (
    <div className="adm-empty">
      <h1>This page or item is not here</h1>
      <p>It may have been deleted.</p>
      <a className="btn btn-ink" href="/admin">Go to overview</a>
    </div>
  );
}
