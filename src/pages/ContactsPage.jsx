import { useEffect, useMemo, useState } from 'react'
import Layout from '../components/Layout'

const STORAGE_KEY = 'zinfinitePreferredContacts'

const defaultContacts = {
  brokers: [
    { id: 'b1', company: 'TQL', contact: 'Lindsey Crosier', phone: '(800) 580-3101', email: 'ops@tql.com', notes: 'Fast updates and weekend coverage' },
  ],
  shippers: [
    { id: 's1', company: 'ADR Transportation Partner', contact: 'Shipping Desk', phone: '(702) 934-3323', email: 'dispatch@example.com', notes: 'Primary shipper contact' },
  ],
}

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : defaultContacts
  } catch {
    return defaultContacts
  }
}

function ContactCard({ item, onRemove }) {
  return (
    <div className="contact-card">
      <div className="contact-card-top">
        <div>
          <h3>{item.company}</h3>
          <p className="muted">{item.contact || 'No contact name added'}</p>
        </div>
        <button className="ghost-btn compact" onClick={() => onRemove(item.id)}>Remove</button>
      </div>
      <div className="contact-grid">
        <div><span className="label">Phone</span><strong>{item.phone || '—'}</strong></div>
        <div><span className="label">Email</span><strong>{item.email || '—'}</strong></div>
      </div>
      <div className="top-space">
        <span className="label">Notes</span>
        <p className="muted">{item.notes || 'No notes added yet.'}</p>
      </div>
    </div>
  )
}

export default function ContactsPage() {
  const [tab, setTab] = useState('brokers')
  const [message, setMessage] = useState('')
  const [contacts, setContacts] = useState(defaultContacts)
  const [form, setForm] = useState({ company: '', contact: '', phone: '', email: '', notes: '' })

  useEffect(() => {
    setContacts(loadSaved())
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts))
  }, [contacts])

  const activeList = useMemo(() => contacts[tab] || [], [contacts, tab])

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleAdd = (e) => {
    e.preventDefault()
    if (!form.company.trim()) {
      setMessage('Please add at least a company name.')
      return
    }

    const newItem = {
      id: `${tab}-${Date.now()}`,
      company: form.company.trim(),
      contact: form.contact.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      notes: form.notes.trim(),
    }

    setContacts((prev) => ({
      ...prev,
      [tab]: [newItem, ...prev[tab]],
    }))
    setForm({ company: '', contact: '', phone: '', email: '', notes: '' })
    setMessage(`Added to preferred ${tab === 'brokers' ? 'broker' : 'shipper'} list.`)
  }

  const handleRemove = (id) => {
    setContacts((prev) => ({
      ...prev,
      [tab]: prev[tab].filter((item) => item.id !== id),
    }))
    setMessage(`Removed from preferred ${tab === 'brokers' ? 'broker' : 'shipper'} list.`)
  }

  return (
    <Layout>
      <div className="page-header">
        <div>
          <h1>Preferred Contacts</h1>
          <p className="muted">Maintain your preferred broker and shipper contacts in one place.</p>
        </div>
      </div>

      <div className="contact-switcher">
        <button className={tab === 'brokers' ? 'primary-btn' : 'ghost-btn'} onClick={() => setTab('brokers')}>Preferred Brokers</button>
        <button className={tab === 'shippers' ? 'primary-btn' : 'ghost-btn'} onClick={() => setTab('shippers')}>Preferred Shippers</button>
      </div>

      <div className="card-grid top-space">
        <div className="card">
          <h3>Add {tab === 'brokers' ? 'Broker' : 'Shipper'} Contact</h3>
          <form className="form-grid top-space" onSubmit={handleAdd}>
            <label><span>Company</span><input value={form.company} onChange={(e) => setField('company', e.target.value)} placeholder="Company name" /></label>
            <label><span>Contact Name</span><input value={form.contact} onChange={(e) => setField('contact', e.target.value)} placeholder="Main contact" /></label>
            <label><span>Phone</span><input value={form.phone} onChange={(e) => setField('phone', e.target.value)} placeholder="Phone number" /></label>
            <label><span>Email</span><input value={form.email} onChange={(e) => setField('email', e.target.value)} placeholder="Email address" /></label>
            <label><span>Notes</span><input value={form.notes} onChange={(e) => setField('notes', e.target.value)} placeholder="Preferred lanes, timing, notes" /></label>
            {message && <div className="muted">{message}</div>}
            <button type="submit" className="primary-btn">Add to Preferred List</button>
          </form>
        </div>

        <div className="card">
          <h3>{tab === 'brokers' ? 'Preferred Broker List' : 'Preferred Shipper List'}</h3>
          <p className="muted">Add or remove companies easily as your network changes.</p>
          <div className="contacts-list top-space">
            {activeList.length ? activeList.map((item) => (
              <ContactCard key={item.id} item={item} onRemove={handleRemove} />
            )) : <p className="muted">No contacts in this list yet.</p>}
          </div>
        </div>
      </div>
    </Layout>
  )
}
