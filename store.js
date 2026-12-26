import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { INITIAL } from '../../data/mechanic.js'

const KEY = 'motrix.mechanic'
const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || INITIAL } catch { return INITIAL }
}

export function useMechanicState() {
  const [data, setData] = useState(load)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* storage unavailable */ }
  }, [data])
  const updateJob = (id, changes) =>
    setData((d) => ({ ...d, jobs: d.jobs.map((j) => (j.id === id ? { ...j, ...changes } : j)) }))
  return { ...data, setData, updateJob }
}

export const useMechanic = () => useOutletContext()
