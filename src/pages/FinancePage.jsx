import Layout from '../components/Layout'
import { baseLoads, calculateLoadMetrics, formatCurrency, formatPercent, summarizeLoads } from '../data/dispatchData'

const loads = baseLoads.map(calculateLoadMetrics)
const summary = summarizeLoads(baseLoads)

export default function FinancePage() {
  return (
    <Layout>
      <div className="page-header">
        <div>
          <h1>Finance & Profit Dashboard</h1>
          <p className="muted">Invoice generation, rate confirmation review, EIA-based fuel estimating, profitability, and factoring readiness.</p>
        </div>
      </div>

      <div className="card-grid">
        <div className="card"><h3>Total Revenue</h3><p>{formatCurrency(summary.totalRate)}</p></div>
        <div className="card"><h3>Total Fuel Cost</h3><p>{formatCurrency(summary.totalFuelCost)}</p></div>
        <div className="card"><h3>Gross Profit</h3><p>{formatCurrency(summary.totalProfit)}</p></div>
        <div className="card"><h3>Avg Margin</h3><p>{formatPercent(summary.averageMargin)}</p></div>
      </div>

      <div className="card-grid top-space">
        <div className="card"><h3>Total Gallons</h3><p>{summary.totalGallons.toFixed(1)}</p></div>
        <div className="card"><h3>Avg Diesel Price</h3><p>{formatCurrency(summary.averageDieselPrice)}</p></div>
        <div className="card"><h3>Avg CPM Loaded</h3><p>{summary.averageCpmLoaded.toFixed(2)}</p></div>
        <div className="card"><h3>Avg CPM w/ DH</h3><p>{summary.averageCpmWithDh.toFixed(2)}</p></div>
      </div>

      <div className="card-grid two-col top-space">
        <div className="card">
          <h3>Invoice Generator</h3>
          <div className="invoice-sheet top-space-sm">
            <div className="section-title-row"><strong>Zinfinite Logistics LLC</strong><strong>Invoice #INV-10854</strong></div>
            <p className="muted">Bill to: TQL</p>
            <table className="simple-table">
              <tbody>
                <tr><td>Load ID</td><td>10854</td></tr>
                <tr><td>Lane</td><td>Atlanta, GA → Dallas, TX</td></tr>
                <tr><td>Linehaul</td><td>{formatCurrency(2800)}</td></tr>
                <tr><td>Estimated Fuel</td><td>{formatCurrency(loads[0].fuelCost)}</td></tr>
                <tr><td>Terms</td><td>Net 30</td></tr>
              </tbody>
            </table>
            <div className="invoice-total">Amount Due: {formatCurrency(2800)}</div>
            <button className="primary-btn top-space-sm">Generate Invoice PDF</button>
          </div>
        </div>

        <div className="card">
          <h3>EIA Weekly Diesel Estimator</h3>
          <p className="muted">Nearest weekly regional price is selected from the pickup week and pickup state.</p>
          <div className="mini-grid top-space-sm">
            <div><span className="label">Pickup Week</span><strong>{loads[0].dieselWeeklyDate}</strong></div>
            <div><span className="label">Region</span><strong>{loads[0].pickupDieselRegion}</strong></div>
            <div><span className="label">Truck MPG</span><strong>{loads[0].truckMpg.toFixed(1)}</strong></div>
            <div><span className="label">Diesel</span><strong>{formatCurrency(loads[0].dieselPricePerGallon)}</strong></div>
            <div><span className="label">All Miles</span><strong>{loads[0].allMiles}</strong></div>
            <div><span className="label">Est. Gallons</span><strong>{loads[0].estimatedGallons.toFixed(1)}</strong></div>
          </div>
        </div>
      </div>

      <div className="table-card top-space">
        <div className="section-title-row">
          <h3>Profit by Load</h3>
          <p className="muted no-margin">Fuel uses weekly EIA regional diesel pricing matched to the pickup state.</p>
        </div>
        <div className="table-wrap top-space-sm">
          <table>
            <thead>
              <tr>
                <th>Load ID</th>
                <th>Broker</th>
                <th>Pickup Date</th>
                <th>Truck MPG</th>
                <th>Diesel $/Gal</th>
                <th>Gallons</th>
                <th>Fuel Cost</th>
                <th>Total Cost</th>
                <th>Profit</th>
                <th>Margin</th>
                <th>Factor Status</th>
              </tr>
            </thead>
            <tbody>
              {loads.map((load) => (
                <tr key={load.id}>
                  <td>{load.id}</td>
                  <td>{load.broker}</td>
                  <td>{load.pickupDate}</td>
                  <td>{load.truckMpg.toFixed(1)}</td>
                  <td>{formatCurrency(load.dieselPricePerGallon)}</td>
                  <td>{load.estimatedGallons.toFixed(1)}</td>
                  <td>{formatCurrency(load.fuelCost)}</td>
                  <td>{formatCurrency(load.totalCost)}</td>
                  <td>{formatCurrency(load.grossProfit)}</td>
                  <td>{formatPercent(load.marginPercent)}</td>
                  <td>{load.factorStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  )
}
