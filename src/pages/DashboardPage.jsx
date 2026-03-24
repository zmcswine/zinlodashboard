import Layout from '../components/Layout'
import { useAuth } from '../AuthContext'
import { baseLoads, summarizeLoads, formatCurrency, formatPercent } from '../data/dispatchData'

const summary = summarizeLoads(baseLoads)

export default function DashboardPage() {
  const { profile } = useAuth()
  const isDriver = profile?.role === 'driver'

  return (
    <Layout>
      <div className="page-header">
        <div>
          <h1>Operations Dashboard</h1>
          <p className="muted">Welcome back, {profile?.name || profile?.email || 'team member'}.</p>
        </div>
      </div>
      <div className="card-grid">
        <div className="card"><h3>Role</h3><p>{profile?.role}</p></div>
        <div className="card"><h3>{isDriver ? 'Assigned Truck' : 'Revenue'}</h3><p>{isDriver ? (profile?.truckNumber || 'TBD') : formatCurrency(summary.totalRate)}</p></div>
        <div className="card"><h3>{isDriver ? 'Assigned Loads' : 'Fuel Cost'}</h3><p>{isDriver ? '3' : formatCurrency(summary.totalFuelCost)}</p></div>
        <div className="card"><h3>{isDriver ? 'On-Time Check Calls' : 'Avg Margin'}</h3><p>{isDriver ? '100%' : formatPercent(summary.averageMargin)}</p></div>
      </div>
      <div className="card-grid top-space">
        <div className="card"><h3>Total Gallons</h3><p>{summary.totalGallons.toFixed(1)}</p></div>
        <div className="card"><h3>Avg Diesel Price</h3><p>{formatCurrency(summary.averageDieselPrice)}</p></div>
        <div className="card"><h3>Avg CPM Loaded</h3><p>{summary.averageCpmLoaded.toFixed(2)}</p></div>
        <div className="card"><h3>Avg CPM w/ DH</h3><p>{summary.averageCpmWithDh.toFixed(2)}</p></div>
      </div>
      <div className="card-grid single-gap top-space">
        <div className="card wide-card">
          <h3>{isDriver ? 'Driver Snapshot' : 'Operations Snapshot'}</h3>
          <p>
            {isDriver
              ? 'Drivers can view assigned load details, stop sequence, delivery windows, uploaded paperwork expectations, and dispatch check call requirements.'
              : 'Dispatchers and admins can monitor GPS tracking, check calls, BOL/POD uploads, broker integrations, invoicing, EIA-based weekly diesel fuel estimating, profitability, and factoring readiness in one shared workspace.'}
          </p>
        </div>
      </div>
    </Layout>
  )
}
