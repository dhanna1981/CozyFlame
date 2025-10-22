"use client"
import React, { useState } from 'react'

export default function ChatBubble() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<{role:string,content:string}[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  async function send() {
    if (!input.trim()) return
    const userMsg = input
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)
    try {
      const res = await fetch('/api/chatbot/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply || 'Sorry, no response.' }])
    } catch (e: any) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error: ' + (e.message || String(e)) }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Bubble */}
      <div onClick={()=>setOpen(!open)} style={{position:'fixed', right:20, bottom:80, width:60, height:60, borderRadius:30, background:'#3b82f6', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', boxShadow:'0 4px 12px rgba(0,0,0,0.15)', zIndex:70}}>
        💬
      </div>

      {/* Panel */}
      {open && (
        <div style={{position:'fixed', right:20, bottom:150, width:350, height:450, background:'#fff', borderRadius:12, boxShadow:'0 10px 40px rgba(0,0,0,0.2)', display:'flex', flexDirection:'column', zIndex:70}}>
          <div style={{padding:12, background:'#3b82f6', color:'#fff', borderRadius:'12px 12px 0 0', fontWeight:600}}>Cozy — Your Holiday Assistant</div>
          <div style={{flex:1, overflowY:'auto', padding:12}}>
            {messages.map((m,i)=>(
              <div key={i} style={{marginBottom:10, textAlign: m.role==='user'?'right':'left'}}>
                <div style={{display:'inline-block', background: m.role==='user'?'#dbeafe':'#f3f4f6', padding:'8px 12px', borderRadius:8, maxWidth:'80%'}}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && <div style={{textAlign:'center', color:'#999'}}>Cozy is typing...</div>}
          </div>
          <div style={{display:'flex', padding:8, borderTop:'1px solid #eee'}}>
            <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter' && send()} placeholder="Ask me anything..." style={{flex:1, border:'1px solid #ddd', padding:8, borderRadius:6}} />
            <button onClick={send} disabled={loading} style={{marginLeft:8, background:'#3b82f6', color:'#fff', padding:'8px 16px', borderRadius:6, border:'none'}}>Send</button>
          </div>
        </div>
      )}
    </>
  )
}
