import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Chats = () => {
    const [chats, setChats] = useState([])
    const fetchChats = async () => {
        const response = await axios.get('http://localhost:5000/api/chats')
        setChats(response.data)
    }
    useEffect(() => {
        fetchChats()
    },[])
  return (
    <div>
     {chats.map((item) => (
        <div key={item._id}>{item.chatName}</div>
     ))}
    </div>
  )
}

export default Chats
