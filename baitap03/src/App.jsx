import { useState, useEffect } from 'react'

function Bai3() {
  const [userId, setUserId] = useState(1)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Fetch lại khi userId thay đổi
  useEffect(() => {
    // Validate userId (1-10)
    if (userId < 1 || userId > 10) {
      setError('User ID phải từ 1 đến 10')
      setUser(null)
      return
    }

    setLoading(true)
    setError(null)

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('User not found')
        }
        return response.json()
      })
      .then(data => {
        setUser(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [userId]) // Fetch lại khi userId thay đổi

  return (
    <div style={{ padding: '20px' }}>
      <h2>Bài 3 - Tìm User theo ID</h2>
      
      <div>
        <label>Nhập User ID (1-10): </label>
        <input 
          type="number" 
          value={userId}
          onChange={(e) => setUserId(Number(e.target.value))}
          min="1"
          max="10"
        />
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {user && !loading && !error && (
        <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd' }}>
          <h3>{user.name}</h3>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>
        </div>
      )}
    </div>
  )
}

export default Bai3
