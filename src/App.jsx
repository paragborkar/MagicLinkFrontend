import { useState, useEffect } from 'react'
import { Routes, Route, useParams } from 'react-router-dom'
import Card from './components/Card'
import Loader from './components/Loader'
import ErrorMessage from './components/ErrorMessage'
import UserInfo from './components/UserInfo'
import UploadSection from './components/UploadSection'
import SuccessMessage from './components/SuccessMessage'

function MagicEntry() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [uploaded, setUploaded] = useState(false)

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`http://localhost:8079/api/magic-link/${id}`)
        if (!response.ok) {
          throw new Error('Failed')
        }

        const data = await response.json()

        if (!data || !data.name) {
          throw new Error('Invalid data')
        }

        setUser(data)
      } catch (err) {
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchData()
    }
  }, [id])

  const handleUpload = async (file) => {
    if (file && user) {
      setLoading(true)
      try {
        // We aren't actually uploading the file binary yet as requested, 
        // just updating the backend that a document was added.
        // Generating a unique doc ID or using the filename could work. 
        // Using a comprehensive one here.
        const docId = `doc_${Date.now()}`;

        const response = await fetch('http://localhost:8079/api/magic-link/document', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            id: user.id,
            name: user.name,
            documentIds: [docId]
          })
        });

        if (response.ok) {
          setUploaded(true);
        } else {
          console.error("Failed to update document status");
          // Optional: Show some UI feedback for failure
        }
      } catch (e) {
        console.error("Network error during upload sync", e);
      } finally {
        setLoading(false)
      }
    }
  }

  if (loading) {
    return <Loader />
  }

  if (error) {
    return <ErrorMessage />
  }

  return (
    <Card>
      <UserInfo name={user.name} />

      {!uploaded ? (
        <UploadSection onUpload={handleUpload} />
      ) : (
        <SuccessMessage />
      )}
    </Card>
  )
}

function Landing() {
  return (
    <Card>
      <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Magic Link</h1>
      <p className="text-slate-400 text-lg">Please use the unique link provided to you to access the portal.</p>
    </Card>
  )
}

function NotFound() {
  return (
    <Card>
      <h1 className="text-4xl font-bold mb-4 text-white">404</h1>
      <p className="text-slate-400 text-lg">Page not found</p>
    </Card>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/:id" element={<MagicEntry />} />
      <Route path="/" element={<Landing />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
