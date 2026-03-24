import { useMemo, useState } from 'react'
import Layout from '../components/Layout'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { storage, firebaseEnabled } from '../firebase'
import { baseLoads } from '../data/dispatchData'

const documentTypes = ['BOL', 'POD', 'Rate Confirmation', 'Invoice Backup']

export default function DocumentsPage() {
  const [loadId, setLoadId] = useState(baseLoads[0].id)
  const [docType, setDocType] = useState(documentTypes[0])
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const selectedLoad = useMemo(() => baseLoads.find((item) => item.id === loadId), [loadId])

  async function handleUpload(event) {
    if (!firebaseEnabled) {
      event.preventDefault()
      setMessage('Demo mode: connect Firebase Storage to enable live BOL/POD uploads.')
      setError('')
      return
    }
    event.preventDefault()
    setMessage('')
    setError('')

    if (!file) {
      setError('Choose a file before uploading.')
      return
    }

    try {
      setUploading(true)
      const safeName = file.name.replace(/\s+/g, '_')
      const path = `documents/${loadId}/${docType.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}-${safeName}`
      const fileRef = ref(storage, path)
      await uploadBytes(fileRef, file)
      const url = await getDownloadURL(fileRef)
      setMessage(`Uploaded ${docType} for Load ${loadId}. File URL: ${url}`)
      setFile(null)
      event.target.reset()
    } catch (err) {
      console.error(err)
      setError('Upload failed. Confirm Firebase Storage is enabled and your rules allow authenticated uploads.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <Layout>
      <div className="page-header">
        <div>
          <h1>BOL / POD Documents</h1>
          <p className="muted">Upload signed paperwork, proof of delivery, rate confirmations, and invoice backup to Firebase Storage.</p>
        </div>
      </div>

      <div className="card-grid two-col">
        <div className="card">
          <h3>Upload Document</h3>
          <form className="form-grid top-space-sm" onSubmit={handleUpload}>
            <label>
              <span>Load</span>
              <select value={loadId} onChange={(e) => setLoadId(e.target.value)}>
                {baseLoads.map((item) => <option key={item.id} value={item.id}>{item.id} — {item.pickup} to {item.delivery}</option>)}
              </select>
            </label>
            <label>
              <span>Document Type</span>
              <select value={docType} onChange={(e) => setDocType(e.target.value)}>
                {documentTypes.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label>
              <span>Choose File</span>
              <input type="file" accept=".pdf,.png,.jpg,.jpeg,.doc,.docx" onChange={(e) => setFile(e.target.files?.[0] || null)} />
            </label>
            <button className="primary-btn" type="submit" disabled={uploading}>{uploading ? 'Uploading…' : 'Upload File'}</button>
            {message && <p className="success-msg">{message}</p>}
            {error && <p className="error">{error}</p>}
          </form>
        </div>

        <div className="card">
          <h3>Selected Load Snapshot</h3>
          <div className="mini-grid top-space-sm">
            <div><span className="label">Load ID</span><strong>{selectedLoad?.id}</strong></div>
            <div><span className="label">Broker</span><strong>{selectedLoad?.broker}</strong></div>
            <div><span className="label">BOL #</span><strong>{selectedLoad?.bolNumber}</strong></div>
            <div><span className="label">PO #</span><strong>{selectedLoad?.poNumber}</strong></div>
            <div><span className="label">Pickup</span><strong>{selectedLoad?.pickup}</strong></div>
            <div><span className="label">Delivery</span><strong>{selectedLoad?.delivery}</strong></div>
          </div>
          <p className="muted top-space-sm">Tip: once Firebase Storage is live, uploads can be tied to a Firestore document for permanent document history.</p>
        </div>
      </div>
    </Layout>
  )
}
