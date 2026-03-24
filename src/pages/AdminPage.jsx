import { useEffect, useMemo, useState } from 'react'
import { collection, doc, getDocs, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore'
import Layout from '../components/Layout'
import { db, firebaseEnabled } from '../firebase'
import { useAuth } from '../AuthContext'

const ROLE_OPTIONS = ['admin', 'dispatcher', 'driver']
const ACCESS_BY_ROLE = {
  admin: 'Full access',
  dispatcher: 'Dispatch + driver view',
  driver: 'Driver view only',
}

export default function AdminPage() {
  const { user } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [savingId, setSavingId] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function loadUsers() {
    if (!firebaseEnabled) {
      setUsers([
        { id: 'demo-admin', name: 'Demo Admin', email: 'demo@zinfinite.local', role: 'admin' },
        { id: 'demo-dispatch', name: 'Demo Dispatcher', email: 'dispatch@zinfinite.local', role: 'dispatcher' },
        { id: 'demo-driver', name: 'Demo Driver', email: 'driver@zinfinite.local', role: 'driver' },
      ])
      setLoading(false)
      return
    }
    try {
      setLoading(true)
      setError('')
      const q = query(collection(db, 'users'), orderBy('name'))
      const snap = await getDocs(q)
      const rows = snap.docs.map((item) => ({ id: item.id, ...item.data() }))
      setUsers(rows)
    } catch (err) {
      console.error(err)
      setError('Could not load users from Firestore. Make sure your users collection exists and rules allow admin reads.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  async function handleRoleChange(targetUserId, nextRole) {
    try {
      setSavingId(targetUserId)
      setError('')
      setMessage('')

      if (!firebaseEnabled) {
        setUsers((prev) => prev.map((item) => item.id === targetUserId ? { ...item, role: nextRole } : item))
        setMessage(`Updated demo user role to ${nextRole}.`)
        return
      }

      const ref = doc(db, 'users', targetUserId)
      await updateDoc(ref, {
        role: nextRole,
        updatedAt: serverTimestamp(),
        updatedBy: user?.uid || null,
      })

      setUsers((prev) => prev.map((item) => item.id === targetUserId ? { ...item, role: nextRole } : item))
      setMessage(`Updated user role to ${nextRole}.`)
    } catch (err) {
      console.error(err)
      setError('Role update failed. Confirm this signed-in user is an admin and your Firestore rules allow admin writes.')
    } finally {
      setSavingId(null)
    }
  }

  const counts = useMemo(() => ({
    admin: users.filter((u) => u.role === 'admin').length,
    dispatcher: users.filter((u) => u.role === 'dispatcher').length,
    driver: users.filter((u) => u.role === 'driver').length,
  }), [users])

  return (
    <Layout>
      <div className="page-header">
        <div>
          <h1>Admin Panel</h1>
          <p className="muted">Manage user access directly inside the app. Changes are written to Firestore.</p>
        </div>
        <button className="ghost-btn compact" onClick={loadUsers}>Refresh Users</button>
      </div>

      <div className="card-grid">
        <div className="card">
          <h3>Admins</h3>
          <p className="metric-number">{counts.admin}</p>
          <p className="muted">Full platform access</p>
        </div>
        <div className="card">
          <h3>Dispatchers</h3>
          <p className="metric-number">{counts.dispatcher}</p>
          <p className="muted">Dispatch board and driver access</p>
        </div>
        <div className="card">
          <h3>Drivers</h3>
          <p className="metric-number">{counts.driver}</p>
          <p className="muted">Driver dashboard only</p>
        </div>
      </div>

      {(message || error) && (
        <div className="card top-space">
          {message && <p className="success-msg">{message}</p>}
          {error && <p className="error">{error}</p>}
        </div>
      )}

      <div className="table-card top-space">
        <h3>User Role Management</h3>
        <p className="muted">Each user should exist in Firebase Auth and have a matching document in <strong>users/{'{uid}'}</strong>.</p>

        {loading ? (
          <p className="muted">Loading users…</p>
        ) : users.length === 0 ? (
          <p className="muted">No users found in Firestore yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Current Role</th>
                <th>Access</th>
                <th>Change Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((item) => (
                <tr key={item.id}>
                  <td>{item.name || 'Unnamed user'}</td>
                  <td>{item.email || 'No email set'}</td>
                  <td><span className={`status ${item.role || 'driver'}`}>{item.role || 'driver'}</span></td>
                  <td>{ACCESS_BY_ROLE[item.role] || 'Driver view only'}</td>
                  <td>
                    <div className="role-editor">
                      <select
                        value={item.role || 'driver'}
                        onChange={(e) => handleRoleChange(item.id, e.target.value)}
                        disabled={savingId === item.id}
                      >
                        {ROLE_OPTIONS.map((role) => (
                          <option key={role} value={role}>{role}</option>
                        ))}
                      </select>
                      {savingId === item.id && <span className="muted small-text">Saving…</span>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card top-space">
        <h3>Firestore user document example</h3>
        <pre className="code-block">{`users/{uid}
{
  name: "Andre Roberts",
  email: "andre@example.com",
  role: "driver", // admin | dispatcher | driver
  truckNumber: "T001",
  trailerType: "40FT Flatbed",
  driverStatus: "Available"
}`}</pre>
      </div>
    </Layout>
  )
}
