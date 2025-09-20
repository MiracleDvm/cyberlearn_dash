import React, { useState } from 'react'
import SessionFlowStyled from './components/SessionFlowStyled'
import Navbar from './components/UI/Navbar'
import Dashboard from './components/Dashboard'
import axios from 'axios'

function Login({onLogin}){
  const [username,setUsername]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState(null)
  async function handleSubmit(e){
    e.preventDefault()
    try{
      const res = await axios.post('/api/auth/login/',{username,password})
      onLogin(res.data)
    }catch(err){
      setError('Échec connexion')
    }
  }
  return <div className="container py-10">
    <h2 className="text-2xl mb-4">Connexion</h2>
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-sm">
      <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Nom d'utilisateur" className="border p-2 rounded" />
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Mot de passe" className="border p-2 rounded" />
      {error && <div className="text-red-600">{error}</div>}
      <button className="bg-blue-600 text-white py-2 rounded">Se connecter</button>
    </form>
  </div>
}

function Register({onRegister}){
  const [username,setUsername]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [ok,setOk]=useState(false)
  async function handleSubmit(e){
    e.preventDefault()
    try{
      await axios.post('/api/auth/register/',{username,email,password})
      setOk(true)
    }catch(err){
      console.error(err)
    }
  }
  if(ok) return <div className="container py-10">Compte créé ! Vous pouvez vous connecter.</div>
  return <div className="container py-10">
    <h2 className="text-2xl mb-4">Inscription</h2>
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-sm">
      <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Nom d'utilisateur" className="border p-2 rounded" />
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="border p-2 rounded" />
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Mot de passe" className="border p-2 rounded" />
      <button className="bg-green-600 text-white py-2 rounded">S'inscrire</button>
    </form>
  </div>
}

export default function App(){
  const [tokens,setTokens]=useState(null)
  const [page,setPage]=useState('login')
  const [userTokens,setUserTokens]=useState(null)

  function handleLogin(t){ setTokens(t); setUserTokens(t); setPage('quiz') }
  function handleGoDashboard(){ setPage('dashboard') }
  function handleRegister(){ setPage('register') }

  return <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
    <Navbar user={{first_name: tokens?'User':null}} />
    { !tokens ? (
      page==='login' ? <>
        <Login onLogin={handleLogin} />
        <div className="container mt-4"><button onClick={()=>setPage('register')} className="underline">Créer un compte</button></div>
      </> : <Register />
    ) : (
      <SessionFlowStyled token={tokens.access} onComplete={(res)=>{ setTimeout(()=>setPage('dashboard'),100); }} />
    )}
  </div>
}
