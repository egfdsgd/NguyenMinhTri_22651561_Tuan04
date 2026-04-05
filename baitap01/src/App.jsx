import { useState, useEffect } from 'react'

function Bai1() {
  const [users, setUsers] = useState([])

  // Fetch data khi component mount
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => setUsers(data))
  }, []) // [] = chỉ chạy 1 lần

  return (
    <div style={{ padding: '20px' }}>
      <h2>Bài 1 - Danh sách Users</h2>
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

export default Bai1
