import React, {useEffect, useState} from 'react'
import QuestionCard from './QuestionCard'
import axios from 'axios'

export default function SessionFlow({token, category='entreprise', level='debutant'}){
  const [session, setSession] = useState(null)
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState({})
  const [result, setResult] = useState(null)

  useEffect(()=>{
    if(!token) return
    axios.post('/api/quiz/sessions', {category, level}, {headers: {Authorization: `Bearer ${token}`}})
      .then(res => setSession(res.data))
      .catch(()=>fetchQuestionsFallback(category, level))
  }, [token, category, level])

  function fetchQuestionsFallback(cat, lvl){
    axios.get(`/api/questions?category=${cat}&level=${lvl}`).then(r => {
      const qs = r.data.slice(0,10)
      setQuestions(qs); setSession({question_ids: qs.map(q=>q.id)})
    })
  }

  useEffect(()=>{
    if(session && session.question_ids && questions.length===0){
      axios.get('/api/questions').then(r => {
        const map = r.data.reduce((acc,q)=>{acc[q.id]=q; return acc},{ })
        const qarr = session.question_ids.map(id => map[id]).filter(Boolean)
        setQuestions(qarr)
      })
    }
  }, [session])

  if(result){
    return <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Résultats: {result.score}/10</h3>
      <pre className="mt-2 text-sm text-gray-700 dark:text-gray-200">{JSON.stringify(result.graded, null, 2)}</pre>
    </div>
  }

  if(!questions || questions.length===0) return <div className="text-gray-600 dark:text-gray-300">Chargement...</div>

  const q = questions[current]
  const sel = selected[q.id]

  function handleSelect(idx){
    setSelected({...selected, [q.id]: idx})
  }

  async function handleNext(){
    if(current >= questions.length -1){
      const answers = questions.map(q => ({qId: q.id, selected: selected[q.id] ?? null}))
      try{
        let res
        if(token){
          res = await axios.post(`/api/quiz/sessions/${session.id}/submit`, {answers}, {headers: {Authorization: `Bearer ${token}`}})
        } else {
          res = await axios.post(`/api/quiz/sessions/${session.id}/submit`, {answers})
        }
        setResult(res.data)
      }catch(e){
        console.error(e); alert('Erreur lors de la soumission')
      }
      return
    }
    setCurrent(current+1)
  }

  return (
    <div className="space-y-4">
      <div className="text-gray-800 dark:text-gray-200 font-medium">Question {current+1}/{questions.length}</div>
      <QuestionCard q={q} selectedIndex={sel} onSelect={handleSelect} />
      <div className="flex justify-between mt-4">
        <button
          onClick={()=>setCurrent(Math.max(0,current-1))}
          disabled={current===0}
          className="px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 disabled:opacity-50"
        >
          Précédent
        </button>
        <button
          onClick={handleNext}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          {current===questions.length-1 ? 'Soumettre' : 'Suivant'}
        </button>
      </div>
    </div>
  )
}
