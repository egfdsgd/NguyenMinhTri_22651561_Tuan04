import { useState, useEffect } from 'react'

// Sử dụng JSONPlaceholder làm mock API
const API_URL = 'https://jsonplaceholder.typicode.com/todos'

function Bai5() {
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // GET: Fetch danh sách todos
  useEffect(() => {
    fetch(API_URL + '?_limit=10') // Chỉ lấy 10 items
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => setError(err.message))
  }, [])

  // POST: Thêm todo mới
  const handleAddTodo = async (e) => {
    e.preventDefault()
    
    if (!newTodo.trim()) {
      alert('Vui lòng nhập nội dung todo')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: newTodo,
          completed: false,
          userId: 1
        })
      })

      const data = await response.json()
      
      // Update UI sau khi API thành công
      setTodos([data, ...todos]) // Thêm vào đầu danh sách
      setNewTodo('') // Reset input
      
    } catch (err) {
      setError('Lỗi khi thêm todo: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  // DELETE: Xóa todo
  const handleDeleteTodo = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      // Update UI sau khi xóa thành công
      setTodos(todos.filter(todo => todo.id !== id))
      
    } catch (err) {
      setError('Lỗi khi xóa todo: ' + err.message)
    }
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px' }}>
      <h2>Bài 5 - Todo List (CRUD)</h2>

      {/* Form thêm mới */}
      <form onSubmit={handleAddTodo} style={{ marginBottom: '20px' }}>
        <input 
          type="text"
          placeholder="Nhập todo mới..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          style={{ padding: '8px', width: '70%' }}
          disabled={loading}
        />
        <button 
          type="submit" 
          style={{ padding: '8px 16px', marginLeft: '10px' }}
          disabled={loading}
        >
          {loading ? 'Đang thêm...' : 'Thêm'}
        </button>
      </form>

      {/* Error message */}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Danh sách todos */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li 
            key={todo.id} 
            style={{ 
              padding: '10px', 
              marginBottom: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span style={{ 
              textDecoration: todo.completed ? 'line-through' : 'none' 
            }}>
              {todo.title}
            </span>
            <button 
              onClick={() => handleDeleteTodo(todo.id)}
              style={{ 
                background: 'red', 
                color: 'white', 
                border: 'none',
                padding: '5px 10px',
                cursor: 'pointer',
                borderRadius: '3px'
              }}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Bai5
