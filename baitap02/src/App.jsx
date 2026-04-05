import { useState, useEffect } from 'react'

function Bai2() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        if (!response.ok) {
          throw new Error('Lỗi khi fetch API')
        }
        return response.json()
      })
      .then(data => {
        setUsers(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  // Hiển thị loading
  if (loading) {
    return <div style={{ padding: '20px' }}>Loading...</div>
  }

  // Hiển thị error
  if (error) {
    return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>
  }

  // Hiển thị data
  return (
    <div style={{ padding: '20px' }}>
      <h2>Bài 2 - Users với Loading & Error</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <strong>{user.name}</strong> - {user.email}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Bai2
