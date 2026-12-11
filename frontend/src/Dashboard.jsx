import { useEffect, useState } from "react";
import { formatCurrency } from "./dashboard.js";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE}/api/summary`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Dashboard API returned ${response.status}`);
        return response.json();
      })
      .then(setSummary)
      .catch((reason) => {
        if (reason.name !== "AbortError") setError(reason.message);
      });
    return () => controller.abort();
  }, []);

  return (
    <main className="page">
      <header className="topbar">
        <p className="eyebrow">Portfolio overview</p>
        <h1>Fictional Finance Dashboard</h1>
      </header>
      <section className="notice" aria-label="Important disclaimer">
        <strong>Fictional data — not financial advice.</strong>
        <span>This demo is not connected to accounts or real market data.</span>
      </section>
      {error && <p className="status error" role="alert">Could not load dashboard: {error}</p>}
      {!summary && !error && <p className="status" role="status">Loading fictional summary…</p>}
      {summary && (
        <>
          <section className="summary-card" aria-labelledby="total-heading">
            <div>
              <p className="eyebrow">Sample total value</p>
              <h2 id="total-heading">{formatCurrency(summary.total_value, summary.currency)}</h2>
            </div>
            <p className="as-of">Fictional snapshot · {summary.as_of}</p>
          </section>
          <section className="holdings" aria-labelledby="holdings-heading">
            <h2 id="holdings-heading">Sample holdings</h2>
            <div className="table-scroll">
              <table>
                <caption>Fictional asset values for interface demonstration only</caption>
                <thead>
                  <tr><th scope="col">Symbol</th><th scope="col">Name</th><th scope="col">Units</th><th scope="col">Sample price</th><th scope="col">Daily change</th><th scope="col">Sample value</th></tr>
                </thead>
                <tbody>
                  {summary.holdings.map((item) => (
                    <tr key={item.symbol}>
                      <th scope="row">{item.symbol}</th>
                      <td>{item.name}</td>
                      <td>{item.units}</td>
                      <td>{formatCurrency(item.price, summary.currency)}</td>
                      <td className={item.daily_change_pct < 0 ? "negative" : "positive"}>
                        {item.daily_change_pct > 0 ? "+" : ""}{item.daily_change_pct}%
                      </td>
                      <td>{formatCurrency(item.market_value, summary.currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <p className="footnote">{summary.disclaimer}</p>
        </>
      )}
    </main>
  );
}
