import Layout from '../components/Layout'
import { baseLoads, calculateLoadMetrics, formatCurrency } from '../data/dispatchData'

const loads = baseLoads.map(calculateLoadMetrics)

const columns = [
  ['Load ID', (load) => load.id],
  ['Broker', (load) => load.broker],
  ['Pickup', (load) => load.pickup],
  ['Delivery', (load) => load.delivery],
  ['Driver', (load) => load.driver],
  ['Status', (load) => load.status, true],
  ['Rate', (load) => formatCurrency(load.rate)],
  ['O-DH', (load) => load.odh],
  ['LOADED MILES', (load) => load.loadedMiles],
  ['ALL MILES', (load) => load.allMiles],
  ['D-DH', (load) => load.ddh],
  ['Truck MPG', (load) => load.truckMpg.toFixed(1)],
  ['Diesel $/Gal', (load) => formatCurrency(load.dieselPricePerGallon)],
  ['Est. Gallons', (load) => load.estimatedGallons.toFixed(1)],
  ['Est. Fuel Cost', (load) => formatCurrency(load.fuelCost)],
  ['CPM (LOADED MILES)', (load) => `$${load.cpmLoaded.toFixed(2)}`],
  ['CPM (LOADED MILES) W/ DH', (load) => `$${load.cpmLoadedWithDh.toFixed(2)}`],
]

export default function DispatchPage() {
  return (
    <Layout>
      <div className="page-header">
        <div>
          <h1>Dispatch Board</h1>
          <p className="muted">Dispatcher and admin workspace for active freight with EIA weekly diesel-based fuel estimates.</p>
        </div>
        <button className="primary-btn">Add Load</button>
      </div>

      <div className="card info-card top-space-sm">
        <strong>Fuel estimator source</strong>
        <p className="muted no-margin">
          Diesel price is mapped from the pickup state to the nearest EIA weekly on-highway diesel region for the pickup week.
        </p>
      </div>

      <div className="table-card desktop-only top-space">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {columns.map(([label]) => (
                  <th key={label}>{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loads.map((load) => (
                <tr key={load.id}>
                  {columns.map(([label, getter, isStatus]) => (
                    <td key={label}>
                      {isStatus ? (
                        <span className={`status ${String(getter(load)).toLowerCase().replace(/\s+/g, '-')}`}>
                          {getter(load)}
                        </span>
                      ) : (
                        getter(load)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mobile-cards mobile-only top-space">
        {loads.map((load) => (
          <article className="dispatch-mobile-card" key={load.id}>
            <div className="dispatch-mobile-top">
              <div>
                <h3>Load #{load.id}</h3>
                <p className="muted">{load.broker}</p>
              </div>
              <span className={`status ${load.status.toLowerCase().replace(/\s+/g, '-')}`}>{load.status}</span>
            </div>

            <div className="mobile-route-block">
              <div>
                <span className="field-label">Pickup</span>
                <strong>{load.pickup}</strong>
              </div>
              <div>
                <span className="field-label">Delivery</span>
                <strong>{load.delivery}</strong>
              </div>
            </div>

            <div className="mobile-stat-grid">
              <div className="mobile-stat"><span className="field-label">Driver</span><strong>{load.driver}</strong></div>
              <div className="mobile-stat"><span className="field-label">Rate</span><strong>{formatCurrency(load.rate)}</strong></div>
              <div className="mobile-stat"><span className="field-label">O-DH</span><strong>{load.odh}</strong></div>
              <div className="mobile-stat"><span className="field-label">Loaded Miles</span><strong>{load.loadedMiles}</strong></div>
              <div className="mobile-stat"><span className="field-label">All Miles</span><strong>{load.allMiles}</strong></div>
              <div className="mobile-stat"><span className="field-label">D-DH</span><strong>{load.ddh}</strong></div>
              <div className="mobile-stat"><span className="field-label">Truck MPG</span><strong>{load.truckMpg.toFixed(1)}</strong></div>
              <div className="mobile-stat"><span className="field-label">Diesel $/Gal</span><strong>{formatCurrency(load.dieselPricePerGallon)}</strong></div>
              <div className="mobile-stat"><span className="field-label">Est. Gallons</span><strong>{load.estimatedGallons.toFixed(1)}</strong></div>
              <div className="mobile-stat"><span className="field-label">Est. Fuel Cost</span><strong>{formatCurrency(load.fuelCost)}</strong></div>
              <div className="mobile-stat"><span className="field-label">CPM Loaded</span><strong>${load.cpmLoaded.toFixed(2)}</strong></div>
              <div className="mobile-stat"><span className="field-label">CPM w/ DH</span><strong>${load.cpmLoadedWithDh.toFixed(2)}</strong></div>
            </div>

            <div className="fuel-meta-row">
              <span className="field-label">EIA Pickup Week</span>
              <strong>{load.dieselWeeklyDate}</strong>
              <span className="field-label">Region</span>
              <strong>{load.pickupDieselRegion}</strong>
            </div>
          </article>
        ))}
      </div>
    </Layout>
  )
}
