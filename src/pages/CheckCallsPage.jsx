import Layout from '../components/Layout'
import { checkCalls } from '../data/dispatchData'

export default function CheckCallsPage() {
  return (
    <Layout>
      <div className="page-header">
        <div>
          <h1>Driver Check Calls</h1>
          <p className="muted">Schedule and track check calls for pickup, in-transit updates, delays, and delivery confirmations.</p>
        </div>
        <button className="primary-btn">Add Check Call</button>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Check Call ID</th>
              <th>Load ID</th>
              <th>Driver</th>
              <th>Type</th>
              <th>Scheduled</th>
              <th>Status</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {checkCalls.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.loadId}</td>
                <td>{item.driver}</td>
                <td>{item.type}</td>
                <td>{item.scheduledAt}</td>
                <td><span className={`status ${item.status.toLowerCase().replace(/\s+/g, '-')}`}>{item.status}</span></td>
                <td>{item.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  )
}
