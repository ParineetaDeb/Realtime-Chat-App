import { useState, useEffect } from 'react'
import axios from 'axios'
import { io } from 'socket.io-client'

const socket = io('http://localhost:5000')

function App() {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [name, setName] = useState('')
  const [joined, setJoined] = useState(false)

  useEffect(() => {
    axios.get('http://localhost:5000/api/messages')
      .then((res) => setMessages(res.data))

    socket.on('receiveMessage', (newMsg) => {
      setMessages((prev) => [...prev, newMsg])
    })

    return () => socket.off('receiveMessage')
  }, [])

  const sendMessage = async () => {
    if (text.trim() === '') return
    await axios.post('http://localhost:5000/api/messages', {
      sender: name,
      text: text
    })
    setText('')
  }

  if (!joined) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Enter your name to join chat</h2>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
        <button onClick={() => name.trim() && setJoined(true)}>Join</button>
      </div>
    )
  }

  return (
    <div style={{ padding: '20px', maxWidth: '500px' }}>
      <h2>Chat App</h2>
      <div style={{ border: '1px solid #ccc', height: '300px', overflowY: 'auto', padding: '10px', marginBottom: '10px' }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{ marginBottom: '8px' }}>
            <b>{msg.sender}:</b> {msg.text}
            <div style={{ fontSize: '11px', color: 'gray' }}>
              {new Date(msg.timestamp).toLocaleTimeString()}
            </div>
          </div>
        ))}
      </div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
        placeholder="Type a message"
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  )
}

export default App