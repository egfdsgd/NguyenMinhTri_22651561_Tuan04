import { useState, useEffect } from 'react'

function Bai4() {
  const [posts, setPosts] = useState([]) // Data gốc (không thay đổi)
  const [filteredPosts, setFilteredPosts] = useState([]) // Data hiển thị
  const [searchText, setSearchText] = useState('')
  const [loading, setLoading] = useState(true)

  // Fetch 1 lần duy nhất
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => {
        setPosts(data)
        setFilteredPosts(data) // Hiển thị toàn bộ ban đầu
        setLoading(false)
      })
  }, [])

  // Filter khi searchText thay đổi (không gọi lại API)
  useEffect(() => {
    const filtered = posts.filter(post => 
      post.title.toLowerCase().includes(searchText.toLowerCase())
    )
    setFilteredPosts(filtered)
  }, [searchText, posts])

  if (loading) return <div style={{ padding: '20px' }}>Loading...</div>

  return (
    <div style={{ padding: '20px' }}>
      <h2>Bài 4 - Search Posts</h2>
      
      <div>
        <input 
          type="text"
          placeholder="Tìm kiếm theo title..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ padding: '8px', width: '300px' }}
        />
        <span style={{ marginLeft: '10px' }}>
          Tìm thấy: {filteredPosts.length} / {posts.length}
        </span>
      </div>

      <ul style={{ marginTop: '20px' }}>
        {filteredPosts.map(post => (
          <li key={post.id} style={{ marginBottom: '10px' }}>
            <strong>#{post.id}</strong> - {post.title}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Bai4
