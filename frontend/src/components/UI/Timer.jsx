import React, {useEffect,useState} from 'react'
export default function Timer({initial=0, running=true, onTick}){
  const [t,setT] = useState(initial)
  useEffect(()=>{
    if(!running) return
    const id = setInterval(()=>{ setT(s=>s+1); onTick && onTick(t+1) },1000)
    return ()=>clearInterval(id)
  },[running])
  const mm = String(Math.floor(t/60)).padStart(2,'0')
  const ss = String(t%60).padStart(2,'0')
  return <div className="text-sm font-mono">{mm}:{ss}</div>
}
