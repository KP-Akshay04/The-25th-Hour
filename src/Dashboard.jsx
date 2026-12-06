import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft, Bell, CalendarDays, Check, CheckCircle2, Clock3, LayoutDashboard,
  ListTodo, Plus, Sparkles, Target, Trash2, GraduationCap, ChartNoAxesCombined,
  Settings, X, Pencil, ChevronLeft, ChevronRight, AlarmClock, CalendarCheck,
  MessageCircle, Mic, Volume2, VolumeX, Send, Bot, User, Sparkle,
  BookOpen, ExternalLink, Trophy, RotateCcw, Flag, PlusCircle, CalendarRange,
  AlertTriangle, RefreshCw, Lightbulb, History, TrendingUp, Play, Pause, Hourglass, Telescope, CalendarClock, WandSparkles
} from 'lucide-react'

const TASKS_KEY = 'the-25th-hour.tasks.v2'
const EXTRA_KEY = 'the-25th-hour.extra-hour.v1'
const ROADMAP_KEY = 'the-25th-hour.learning-roadmap.v1'
const DREAMS_KEY = 'the-25th-hour.dreams.v1'
const SETTINGS_KEY = 'the-25th-hour.settings.v1'
const FIRED_REMINDERS_KEY = 'the-25th-hour.fired-reminders.v1'
const ARIA_VOICE_REMINDERS_KEY = 'the-25th-hour.aria-voice-reminders.v1'
const MISSED_KEY = 'the-25th-hour.missed-opportunities.v1'
const SESSION_KEY = 'the-25th-hour.focus-session.v1'
const TRACKED_KEY = 'the-25th-hour.tracked-seconds.v1'
const FUTURE_KEY = 'the-25th-hour.future-me.v1'
const missedReasons = ['Poor time management','Distractions','Unexpected work','Lack of preparation','Low priority','Other']
const roadmapTemplates = {
  React: [
    ['Foundations of the web','Understand HTML, CSS, JavaScript and how the browser builds a page','MDN Web Docs','https://developer.mozilla.org/en-US/docs/Learn'],
    ['React fundamentals','Build components, pass props and manage state','React Learn','https://react.dev/learn'],
    ['Build interactive interfaces','Work with forms, events, lists and conditional rendering','React Learn: Describing the UI','https://react.dev/learn/describing-the-ui'],
    ['Build and publish a project','Create a small app, organise components and deploy it','Vite Guide','https://vite.dev/guide/']
  ],
  Python: [
    ['Python basics','Learn variables, data types, conditions and loops','Python Tutorial','https://docs.python.org/3/tutorial/'],
    ['Functions and data structures','Practise functions, lists, dictionaries and modules','Python Tutorial: Data Structures','https://docs.python.org/3/tutorial/datastructures.html'],
    ['Files and problem solving','Work with files, exceptions and small coding problems','Python Tutorial: Input and Output','https://docs.python.org/3/tutorial/inputoutput.html'],
    ['Build a Python project','Create a command-line tool or a small automation project','Python Beginner Guide','https://wiki.python.org/moin/BeginnersGuide']
  ],
  Java: [
    ['Java foundations','Understand syntax, variables, data types and control flow','Dev.java Learn','https://dev.java/learn/'],
    ['Object-oriented programming','Practise classes, objects, inheritance and interfaces','Dev.java: Classes and Objects','https://dev.java/learn/classes-objects/'],
    ['Collections and exceptions','Use collections and handle errors clearly','Dev.java Learn','https://dev.java/learn/'],
    ['Build a Java application','Create a small console application using OOP','Dev.java Getting Started','https://dev.java/learn/getting-started/']
  ],
  'AWS & Cloud': [
    ['Cloud fundamentals','Understand cloud concepts, regions, availability zones and shared responsibility','AWS Cloud Essentials','https://aws.amazon.com/getting-started/cloud-essentials/'],
    ['Core AWS services','Explore IAM, EC2 and S3 fundamentals','AWS Skill Builder','https://skillbuilder.aws/'],
    ['Deploy a simple application','Practise deploying and securing a basic web application','AWS Getting Started','https://aws.amazon.com/getting-started/'],
    ['Review and demonstrate','Document your architecture and complete a small cloud project','AWS Architecture Center','https://aws.amazon.com/architecture/']
  ],
  'Full Stack': [
    ['Web foundations','Strengthen HTML, CSS, JavaScript and HTTP basics','MDN Learn Web Development','https://developer.mozilla.org/en-US/docs/Learn'],
    ['Frontend development','Build responsive interfaces with React','React Learn','https://react.dev/learn'],
    ['Backend and APIs','Learn server-side fundamentals and REST API design','MDN Server-side Web Development','https://developer.mozilla.org/en-US/docs/Learn/Server-side'],
    ['Database and deployment','Connect a database, deploy your app and document it','The Odin Project','https://www.theodinproject.com/']
  ]
}
const categories = ['Work', 'Education', 'Personal', 'Health', 'Learning', 'Dreams']
const priorities = ['Low', 'Medium', 'High']
const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'tasks', label: 'My Day', icon: ListTodo },
  { id: 'extra', label: '25th Hour', icon: Clock3 },
  { id: 'aria', label: 'ARIA Assistant', icon: Sparkles },
  { id: 'learning', label: 'Learning Roadmap', icon: GraduationCap },
  { id: 'dreams', label: 'My Dreams', icon: Target },
  { id: 'progress', label: 'Progress', icon: ChartNoAxesCombined },
  { id: 'missed', label: 'Missed Opportunities', icon: AlertTriangle },
  { id: 'future', label: 'Future Me', icon: Telescope },
  { id: 'settings', label: 'Settings', icon: Settings }
]
const todayISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
}
const safeRead = (key, fallback) => {
  try { const value = JSON.parse(localStorage.getItem(key) || 'null'); return value ?? fallback } catch { return fallback }
}
const formatDate = value => new Intl.DateTimeFormat('en', { weekday:'long', month:'long', day:'numeric' }).format(new Date(value + 'T12:00:00'))
const formatTime = value => {
  if (!value) return ''
  const [h,m] = value.split(':').map(Number)
  return new Intl.DateTimeFormat('en', { hour:'numeric', minute:'2-digit' }).format(new Date(2000,0,1,h,m))
}
const emptyForm = () => ({ title:'', description:'', date:todayISO(), start:'09:00', end:'10:00', category:'Personal', priority:'Medium', reminder:false })

export default function Dashboard() {
  const [active, setActive] = useState('overview')
  const [tasks, setTasks] = useState(() => safeRead(TASKS_KEY, []))
  const [selectedDate, setSelectedDate] = useState(todayISO())
  const [filter, setFilter] = useState('all')
  const [form, setForm] = useState(emptyForm())
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [extra, setExtra] = useState(() => safeRead(EXTRA_KEY, { enabled:false, goal:'Pursue a personal dream' }))
  const [chat, setChat] = useState([{ role:'assistant', text:"Hi! I'm ARIA — your planning companion. Ask me to plan your day, check your tasks, or add a task. You can also use the microphone where your browser supports voice input." }])
  const [message, setMessage] = useState('')
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [listening, setListening] = useState(false)
  const [ariaAlwaysOn, setAriaAlwaysOn] = useState(false)
  const recognitionRef = useRef(null)
  const wakeEnabledRef = useRef(false)
  const awaitingCommandRef = useRef(false)
  const conversationModeRef = useRef(false)
  const restartTimerRef = useRef(null)
  const idleTimerRef = useRef(null)
  const [ariaStatus, setAriaStatus] = useState('Inactive')
  const [ariaError, setAriaError] = useState('')
  const [ariaBusy, setAriaBusy] = useState(false)
  const [roadmap, setRoadmap] = useState(() => safeRead(ROADMAP_KEY, null))
  const [roadmapTrack, setRoadmapTrack] = useState('React')
  const [roadmapPace, setRoadmapPace] = useState('4 weeks')
  const [dreams, setDreams] = useState(() => safeRead(DREAMS_KEY, []))
  const [missedRecords, setMissedRecords] = useState(() => safeRead(MISSED_KEY, []))
  const [missedReasonDrafts, setMissedReasonDrafts] = useState({})
  const [missedPeriod, setMissedPeriod] = useState('week')
  const [focusSession, setFocusSession] = useState(() => safeRead(SESSION_KEY, null))
  const [focusNow, setFocusNow] = useState(Date.now())
  const [trackedSeconds, setTrackedSeconds] = useState(() => safeRead(TRACKED_KEY, {}))
  const [futureMe, setFutureMe] = useState(() => safeRead(FUTURE_KEY, {goal:'',dailyMinutes:30,habit:'Practice consistently',currentHabit:'Often postpone practice',createdAt:null}))
  const [futureHorizon, setFutureHorizon] = useState(365)
  const [futureMessage, setFutureMessage] = useState(false)
  const [dreamForm, setDreamForm] = useState({ title:'', description:'', targetDate:'', milestones:'' })
  const [showDreamForm, setShowDreamForm] = useState(false)
  const [settings, setSettings] = useState(() => ({ notificationsEnabled:false, proactiveVoiceEnabled:true, ...safeRead(SETTINGS_KEY, {}) }))
  const [notificationPermission, setNotificationPermission] = useState(() => typeof Notification === 'undefined' ? 'unsupported' : Notification.permission)

  useEffect(() => { localStorage.setItem(TASKS_KEY, JSON.stringify(tasks)) }, [tasks])
  useEffect(() => { localStorage.setItem(EXTRA_KEY, JSON.stringify(extra)) }, [extra])
  useEffect(() => { if (roadmap) localStorage.setItem(ROADMAP_KEY, JSON.stringify(roadmap)); else localStorage.removeItem(ROADMAP_KEY) }, [roadmap])
  useEffect(() => { localStorage.setItem(DREAMS_KEY, JSON.stringify(dreams)) }, [dreams])
  useEffect(() => { localStorage.setItem(MISSED_KEY, JSON.stringify(missedRecords)) }, [missedRecords])
  useEffect(() => { localStorage.setItem(SESSION_KEY, JSON.stringify(focusSession)) }, [focusSession])
  useEffect(() => { localStorage.setItem(TRACKED_KEY, JSON.stringify(trackedSeconds)) }, [trackedSeconds])
  useEffect(() => { localStorage.setItem(FUTURE_KEY, JSON.stringify(futureMe)) }, [futureMe])
  useEffect(() => { if (!focusSession?.running) return; const id=window.setInterval(()=>setFocusNow(Date.now()),1000); return ()=>window.clearInterval(id) }, [focusSession?.running])
  useEffect(() => { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)) }, [settings])

  useEffect(() => {
    if (!settings.notificationsEnabled || notificationPermission !== 'granted') return
    const checkReminders = () => {
      const now = new Date()
      const today = todayISO()
      const fired = safeRead(FIRED_REMINDERS_KEY, [])
      const firedSet = new Set(fired)
      const newlyFired = []
      tasks.forEach(task => {
        if (!task.reminder || task.done || task.date !== today || firedSet.has(task.id)) return
        const [hour, minute] = task.start.split(':').map(Number)
        const due = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute)
        const elapsed = now.getTime() - due.getTime()
        if (elapsed >= 0 && elapsed < 5 * 60 * 1000) {
          try {
            new Notification('The 25th Hour · Task reminder', {
              body: `${task.title} is scheduled to start now.`,
              tag: `25th-hour-${task.id}`
            })
            newlyFired.push(task.id)
          } catch (error) {
            console.warn('Could not show task notification:', error)
          }
        }
      })
      if (newlyFired.length) localStorage.setItem(FIRED_REMINDERS_KEY, JSON.stringify([...fired, ...newlyFired]))
    }
    checkReminders()
    const timer = window.setInterval(checkReminders, 20000)
    return () => window.clearInterval(timer)
  }, [tasks, settings.notificationsEnabled, notificationPermission])

  // ARIA proactively speaks task reminders while the dashboard is open.
  // This is independent of wake-phrase/conversation mode and defaults to enabled.
  useEffect(() => {
    if (settings.proactiveVoiceEnabled === false || !('speechSynthesis' in window)) return
    const checkVoiceReminders = () => {
      const now = new Date()
      const fired = safeRead(ARIA_VOICE_REMINDERS_KEY, {})
      let changed = false
      tasks.forEach(task => {
        if (task.done || !task.date || !task.start) return
        const [year, month, day] = task.date.split('-').map(Number)
        const [hour, minute] = task.start.split(':').map(Number)
        const due = new Date(year, month - 1, day, hour, minute)
        const minutesUntil = Math.round((due.getTime() - now.getTime()) / 60000)
        if (minutesUntil > 10 || minutesUntil < -2) return
        const stage = minutesUntil > 0 ? 'before' : 'start'
        const key = `${task.id}:${task.date}:${task.start}:${stage}`
        if (fired[key]) return
        const message = stage === 'before'
          ? `A quick reminder. ${task.title} starts in ${minutesUntil} minutes.`
          : `It's time for ${task.title}. Your activity is scheduled to start now.`
        try {
          window.speechSynthesis.cancel()
          const utterance = new SpeechSynthesisUtterance(message)
          utterance.rate = 1
          window.speechSynthesis.speak(utterance)
          fired[key] = true
          changed = true
        } catch (error) {
          console.warn('ARIA could not speak a proactive reminder:', error)
        }
      })
      if (changed) localStorage.setItem(ARIA_VOICE_REMINDERS_KEY, JSON.stringify(fired))
    }
    checkVoiceReminders()
    const timer = window.setInterval(checkVoiceReminders, 15000)
    const onVisible = () => { if (document.visibilityState === 'visible') checkVoiceReminders() }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [tasks, settings.proactiveVoiceEnabled])

  const sortedTasks = useMemo(() => [...tasks].sort((a,b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start)), [tasks])
  const todaysTasks = sortedTasks.filter(t => t.date === selectedDate)
  const completed = todaysTasks.filter(t => t.done).length
  const pending = todaysTasks.length - completed
  const progress = todaysTasks.length ? Math.round(completed / todaysTasks.length * 100) : 0
  const recordedTaskIds = new Set(missedRecords.map(record => record.taskId))
  const missedTasks = sortedTasks.filter(task => {
    if (task.done || recordedTaskIds.has(task.id)) return false
    if (task.date < todayISO()) return true
    if (task.date > todayISO()) return false
    const [hour, minute] = (task.end || task.start || '00:00').split(':').map(Number)
    const end = new Date(); end.setHours(hour, minute, 0, 0)
    return end.getTime() < Date.now()
  })
  const missedMinutes = missedRecords.reduce((sum, record) => sum + (record.durationMinutes || 0), 0)
  const periodDays = missedPeriod === 'week' ? 7 : 30
  const recentMisses = missedRecords.filter(record => Date.now() - new Date(record.recordedAt).getTime() <= periodDays*86400000)
  const reasonCounts = missedReasons.map(reason => ({reason,count:recentMisses.filter(record=>record.reason===reason).length})).filter(item=>item.count>0).sort((a,b)=>b.count-a.count)
  const recurringReason = reasonCounts[0]?.count >= 2 ? reasonCounts[0].reason : null
  const visibleTasks = sortedTasks.filter(t => {
    if (filter === 'today') return t.date === todayISO()
    if (filter === 'upcoming') return t.date > todayISO() && !t.done
    if (filter === 'completed') return t.done
    if (filter === 'overdue') return t.date < todayISO() && !t.done
    return true
  })
  const currentNav = navItems.find(item => item.id === active)
  const liveElapsed = focusSession ? Math.max(0, focusSession.elapsedSeconds + (focusSession.running ? Math.floor((focusNow-focusSession.startedAt)/1000) : 0)) : 0
  const formatDuration = seconds => `${Math.floor(seconds/3600)}h ${Math.floor((seconds%3600)/60)}m`
  const totalTracked = Object.values(trackedSeconds).reduce((sum,value)=>sum+value,0)
  const focusByDay = Array.from({length:7},(_,index)=>{
    const day=new Date(); day.setDate(day.getDate()-(6-index))
    const key=`${day.getFullYear()}-${String(day.getMonth()+1).padStart(2,'0')}-${String(day.getDate()).padStart(2,'0')}`
    const seconds=tasks.filter(task=>task.date===key).reduce((sum,task)=>sum+(trackedSeconds[task.id]||0),0)
    return {key,label:day.toLocaleDateString('en',{weekday:'short'}),seconds}
  })
  const bestFocusDay = focusByDay.reduce((best,day)=>day.seconds>best.seconds?day:best,focusByDay[0])
  const maxFocusSeconds = Math.max(3600,...focusByDay.map(day=>day.seconds))

  const futureDays = futureHorizon
  const projectedHours = Math.round((futureMe.dailyMinutes*futureDays/60)*10)/10
  const futureMilestones = [0.25,0.5,0.75,1].map((ratio,index)=>({label:['Build the foundation','Find your rhythm','Create something real','Review your progress'][index],day:Math.max(1,Math.round(futureDays*ratio))}))

  async function enableNotifications() {
    if (!('Notification' in window)) {
      setNotificationPermission('unsupported')
      return
    }
    const permission = await Notification.requestPermission()
    setNotificationPermission(permission)
    setSettings(current => ({...current, notificationsEnabled:permission==='granted'}))
  }
  function saveDream(event) {
    event.preventDefault()
    if (!dreamForm.title.trim()) return
    const milestones = dreamForm.milestones.split(/\r?\n/).map(item=>item.trim()).filter(Boolean).map((title,index)=>({id:`${Date.now()}-${index}`,title,done:false}))
    setDreams(current=>[...current,{id:globalThis.crypto?.randomUUID?.()||String(Date.now()),title:dreamForm.title.trim(),description:dreamForm.description.trim(),targetDate:dreamForm.targetDate,milestones,createdAt:new Date().toISOString()}])
    setDreamForm({title:'',description:'',targetDate:'',milestones:''})
    setShowDreamForm(false)
  }
  function toggleDreamMilestone(dreamId,milestoneId) {
    setDreams(current=>current.map(dream=>dream.id===dreamId?{...dream,milestones:dream.milestones.map(m=>m.id===milestoneId?{...m,done:!m.done}:m)}:dream))
  }
  function deleteDream(id) { setDreams(current=>current.filter(dream=>dream.id!==id)) }
  function createRoadmap() {
    const weeks = Number.parseInt(roadmapPace, 10) || 4
    const steps = roadmapTemplates[roadmapTrack].map((item,index) => ({
      id: `${Date.now()}-${index}`, title:item[0], outcome:item[1], resource:item[2], url:item[3],
      week: Math.min(weeks, Math.floor(index * weeks / roadmapTemplates[roadmapTrack].length) + 1),
      done:false
    }))
    setRoadmap({ track:roadmapTrack, pace:roadmapPace, createdAt:new Date().toISOString(), steps })
  }
  function toggleRoadmapStep(id) {
    setRoadmap(current => current ? ({ ...current, steps:current.steps.map(step => step.id===id ? {...step,done:!step.done} : step) }) : current)
  }
  function addRoadmapTask(step) {
    const date = new Date()
    date.setDate(date.getDate()+1)
    const taskDate = `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`
    setTasks(current => [...current, { id:globalThis.crypto?.randomUUID?.() || String(Date.now()), title:`Learn: ${step.title}`, description:step.outcome, date:taskDate, start:'19:00', end:'20:00', category:'Learning', priority:'Medium', reminder:false, done:false, createdAt:new Date().toISOString() }])
    setActive('tasks')
    setSelectedDate(taskDate)
    setFilter('all')
  }
  function openCreate() { setEditingId(null); setForm(emptyForm()); setShowForm(true) }
  function openEdit(task) {
    setEditingId(task.id)
    setForm({ title:task.title, description:task.description || '', date:task.date, start:task.start, end:task.end, category:task.category, priority:task.priority, reminder:!!task.reminder })
    setShowForm(true)
  }
  function saveTask(event) {
    event.preventDefault()
    if (!form.title.trim() || form.end <= form.start) return
    if (editingId) setTasks(current => current.map(t => t.id === editingId ? { ...t, ...form, title:form.title.trim() } : t))
    else setTasks(current => [...current, { id:globalThis.crypto?.randomUUID?.() || String(Date.now()), ...form, title:form.title.trim(), done:false, createdAt:new Date().toISOString() }])
    setShowForm(false); setEditingId(null); setForm(emptyForm())
  }
  function toggleTask(id) { setTasks(current => current.map(t => t.id === id ? { ...t, done:!t.done } : t)) }
  function deleteTask(id) { setTasks(current => current.filter(t => t.id !== id)) }
  function startFocusSession(task) {
    if (!task) return
    if (focusSession?.running) return
    const previous = focusSession?.taskId === task.id ? focusSession : null
    setFocusSession({taskId:task.id,taskTitle:task.title,startedAt:Date.now(),elapsedSeconds:previous?.elapsedSeconds||0,running:true})
    setFocusNow(Date.now())
  }
  function pauseFocusSession() {
    if (!focusSession?.running) return
    const elapsedSeconds=liveElapsed
    setTrackedSeconds(current=>({...current,[focusSession.taskId]:(current[focusSession.taskId]||0)+Math.max(0,elapsedSeconds-focusSession.elapsedSeconds)}))
    setFocusSession(current=>({...current,running:false,elapsedSeconds,startedAt:null}))
  }
  function resumeFocusSession() {
    if (!focusSession || focusSession.running) return
    setFocusSession(current=>({...current,running:true,startedAt:Date.now()}))
  }
  function finishFocusSession() {
    if (!focusSession) return
    const elapsed=liveElapsed
    const delta=Math.max(0,elapsed-focusSession.elapsedSeconds)
    setTrackedSeconds(current=>({...current,[focusSession.taskId]:(current[focusSession.taskId]||0)+delta}))
    setFocusSession(null)
  }
  function resetFocusSession() { setFocusSession(null) }
  function saveFutureMe(event) {
    event.preventDefault()
    if (!futureMe.goal.trim()) return
    setFutureMe(current=>({...current,createdAt:new Date().toISOString()}))
    setFutureMessage(false)
  }
  function recordMissedTask(task) {
    const reason = missedReasonDrafts[task.id]
    if (!reason) return
    const [sh,sm] = task.start.split(':').map(Number)
    const [eh,em] = task.end.split(':').map(Number)
    const durationMinutes = Math.max(0,(eh*60+em)-(sh*60+sm))
    setMissedRecords(current => [{id:globalThis.crypto?.randomUUID?.()||String(Date.now()),taskId:task.id,title:task.title,category:task.category,plannedDate:task.date,start:task.start,end:task.end,durationMinutes,reason,recordedAt:new Date().toISOString(),recovered:false},...current])
    setMissedReasonDrafts(current=>({...current,[task.id]:''}))
  }
  function recoverOpportunity(record) {
    const next = new Date()
    next.setDate(next.getDate()+1)
    const date = `${next.getFullYear()}-${String(next.getMonth()+1).padStart(2,'0')}-${String(next.getDate()).padStart(2,'0')}`
    const start = record.start || '19:00'
    const [hour,minute] = start.split(':').map(Number)
    const endHour = (hour+1)%24
    const end = record.end && record.end>start ? record.end : `${String(endHour).padStart(2,'0')}:${String(minute).padStart(2,'0')}`
    setTasks(current=>[...current,{id:globalThis.crypto?.randomUUID?.()||String(Date.now()),title:record.title,description:'Recovered from Missed Opportunity Analyzer',date,start,end,category:record.category||'Personal',priority:'Medium',reminder:false,done:false,createdAt:new Date().toISOString()}])
    setMissedRecords(current=>current.map(item=>item.id===record.id?{...item,recovered:true,recoveredAt:new Date().toISOString()}:item))
  }
  function speak(text) {
    if (!voiceEnabled || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 1
    window.speechSynthesis.speak(utterance)
  }
  function respond(text) {
    setChat(current => [...current, { role:'assistant', text }])
    speak(text)
  }
  function sendMessage(raw = message) {
    const text = raw.trim()
    if (!text || ariaBusy) return
    setChat(current => [...current, { role:'user', text }])
    setMessage('')
    setAriaBusy(true)
    const lower = text.toLowerCase()
    let reply = ''
    if (/\b(plan|schedule).*(day|today)|\b(today|day).*(plan|schedule)/.test(lower)) {
      const list = sortedTasks.filter(t => t.date === todayISO())
      if (!list.length) reply = "Your schedule is clear today. Add one important task, then reserve a focused block for it."
      else reply = `Here is your plan for today: ${list.map((t,i)=>`${i+1}. ${t.title}, ${formatTime(t.start)} to ${formatTime(t.end)}${t.done?' — completed':''}`).join('; ')}. You have ${list.filter(t=>!t.done).length} tasks still pending.`
    } else if (/\b(task|tasks|todo|to-do).*(today|have|list)|\bwhat.*(today|tasks)/.test(lower)) {
      const list = sortedTasks.filter(t => t.date === todayISO())
      reply = list.length ? `You have ${list.length} task(s) today: ${list.map(t=>t.title + (t.done?' (done)':'')).join(', ')}.` : "You don't have any tasks scheduled for today."
    } else if (/\b(free time|free|available)\b/.test(lower)) {
      const list = sortedTasks.filter(t => t.date === todayISO() && !t.done)
      reply = list.length ? `You have ${list.length} pending task(s) today. Your open time depends on the gaps between these scheduled blocks: ${list.map(t=>t.start+'–'+t.end).join(', ')}.` : "Your calendar has no pending tasks today. This is a good opportunity to work on a personal goal."
    } else {
      const addMatch = text.match(/^(?:please\s+)?(?:add|create|schedule)\s+(?:a\s+)?(?:task\s+)?(.+)$/i)
      if (addMatch) {
        let title = addMatch[1].trim().replace(/[.!?]+$/,'')
        let hour = 9, minute = 0
        const timeMatch = title.match(/\s+(?:at|on)\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i)
        if (timeMatch) {
          title = title.slice(0, timeMatch.index).trim()
          hour = Number(timeMatch[1])
          minute = Number(timeMatch[2] || 0)
          const meridiem = (timeMatch[3] || '').toLowerCase()
          if (meridiem === 'pm' && hour < 12) hour += 12
          if (meridiem === 'am' && hour === 12) hour = 0
        }
        const start = `${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')}`
        const endHour = (hour + 1) % 24
        const end = `${String(endHour).padStart(2,'0')}:${String(minute).padStart(2,'0')}`
        if (hour > 23 || minute > 59) reply = "That time doesn't look valid. Please say a time like 1:00 PM or 13:00."
        else if (title && title.length < 100) {
          setTasks(current => [...current, { id:globalThis.crypto?.randomUUID?.() || String(Date.now()), title, description:'Added with ARIA', date:todayISO(), start, end, category:'Personal', priority:'Medium', reminder:false, done:false, createdAt:new Date().toISOString() }])
          reply = `Done — I've added “${title}” to today at ${formatTime(start)}. I set aside one hour; you can edit the duration in My Day.`
        } else reply = "Please give me a shorter task name so I can add it."
      } else if (/\b(help|what can you do|commands)\b/.test(lower)) {
        reply = "I can summarize today's schedule, help you plan your day, show your tasks and add a task. Try: “Plan my day”, “What tasks do I have today?” or “Add a React practice session at 7 pm”."
      } else {
        reply = "I can help with your schedule and tasks. Try asking me to plan your day, list today's tasks, or add a task such as “Add reading at 7 pm”."
      }
    }
    window.setTimeout(() => { respond(reply); setAriaBusy(false) }, 250)
  }
  function clearConversationTimers() {
    if (restartTimerRef.current) window.clearTimeout(restartTimerRef.current)
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current)
    restartTimerRef.current = null
    idleTimerRef.current = null
  }
  function armConversationTimeout() {
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current)
    idleTimerRef.current = window.setTimeout(() => {
      conversationModeRef.current = false
      awaitingCommandRef.current = false
      setAriaStatus('Back to listening for “Hey ARIA”')
    }, 25000)
  }
  function stopWakePhrase() {
    wakeEnabledRef.current = false
    conversationModeRef.current = false
    awaitingCommandRef.current = false
    clearConversationTimers()
    if (recognitionRef.current) {
      recognitionRef.current.onend = null
      try { recognitionRef.current.stop() } catch {}
      recognitionRef.current = null
    }
    setAriaAlwaysOn(false)
    setListening(false)
    setAriaStatus('Inactive')
  }
  function startVoice() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!Recognition) {
      setAriaError("Voice input isn't supported in this browser. Try the latest Google Chrome, or type your message.")
      setAriaStatus('Voice unavailable')
      return
    }
    setAriaError('')
    if (recognitionRef.current) { try { recognitionRef.current.stop() } catch {} }
    const recognition = new Recognition()
    recognitionRef.current = recognition
    recognition.lang = 'en-IN'
    recognition.interimResults = false
    recognition.continuous = false
    recognition.onstart = () => { setListening(true); setAriaStatus('Listening for your command') }
    recognition.onend = () => { setListening(false); setAriaStatus('Inactive') }
    recognition.onerror = event => {
      setListening(false)
      const messages = {
        'not-allowed':'Microphone access is blocked. Allow microphone access in your browser settings.',
        'service-not-allowed':'Your browser speech service is unavailable for this session.',
        'audio-capture':'No microphone was detected. Check your microphone connection.',
        'network':'The browser speech service reported a network error.',
        'no-speech':'No speech was detected. Try again.',
        'aborted':'Voice input was stopped.'
      }
      setAriaError(messages[event.error] || 'Voice input stopped. You can try again or type your command.')
      setAriaStatus('Voice input stopped')
    }
    recognition.onresult = event => {
      const result = event.results[event.results.length - 1]
      if (result?.isFinal) sendMessage(result[0].transcript)
    }
    try { recognition.start() } catch {
      setListening(false)
      setAriaStatus('Unable to start')
      setAriaError('The microphone could not start. Check browser permission and try again.')
    }
  }
  function startWakePhrase() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!Recognition) {
      setAriaError("Wake phrase isn't supported by this browser. Try the latest Google Chrome.")
      setAriaStatus('Voice unavailable')
      return
    }
    setAriaError('')
    wakeEnabledRef.current = true
    conversationModeRef.current = false
    awaitingCommandRef.current = false
    setVoiceEnabled(true)
    setAriaAlwaysOn(true)
    setAriaStatus('Say “Hey ARIA”')
    const listen = () => {
      if (!wakeEnabledRef.current) return
      const recognition = new Recognition()
      recognitionRef.current = recognition
      recognition.lang = 'en-IN'
      recognition.interimResults = false
      recognition.continuous = false
      recognition.onstart = () => setListening(true)
      recognition.onresult = event => {
        const result = event.results[event.results.length - 1]
        if (!result?.isFinal) return
        const heard = result[0].transcript.trim()
        const normalized = heard.toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim()

        if (conversationModeRef.current) {
          if (/\b(?:goodbye|good\s+bye|bye)(?:\s+(?:aria|arya|area))?\b|\b(?:stop listening|end conversation|that s all|thats all)\b/.test(normalized)) {
            conversationModeRef.current = false
            if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current)
            idleTimerRef.current = null
            setAriaStatus('Back to listening for “Hey ARIA”')
            respond("Goodbye! Wake phrase mode is active again. Say Hey ARIA whenever you need me.")
            return
          }
          armConversationTimeout()
          setAriaStatus('Processing command')
          sendMessage(heard)
          return
        }

        const wakeMatch = heard.match(/\b(?:hey|hi)\s+(?:aria|arya|area)\b/i)
        if (!wakeMatch) return
        conversationModeRef.current = true
        armConversationTimeout()
        // Keep the original speech transcript so time punctuation such as 1:00 PM
        // and 13:00 survives voice-command parsing.
        const command = heard.slice(wakeMatch.index + wakeMatch[0].length).trim().replace(/^[,\s]+/, '')
        if (command) {
          setAriaStatus('Processing command')
          sendMessage(command)
        } else {
          setAriaStatus('Conversation active')
          respond("I'm listening. You can keep talking, and I'll respond. Say goodbye ARIA when you're finished.")
        }
      }
      recognition.onerror = event => {
        setListening(false)
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed' || event.error === 'audio-capture') {
          wakeEnabledRef.current = false
          conversationModeRef.current = false
          clearConversationTimers()
          setAriaAlwaysOn(false)
          setAriaStatus('Microphone unavailable')
          setAriaError(event.error === 'not-allowed' ? 'Microphone permission was denied. Allow it in your browser settings, then enable Hey ARIA again.' : 'The browser could not access its speech service or microphone. You can still use ARIA by typing.')
        } else if (event.error !== 'no-speech' && event.error !== 'aborted') {
          setAriaError('The speech service interrupted listening. ARIA will try to reconnect.')
        }
      }
      recognition.onend = () => {
        setListening(false)
        if (!wakeEnabledRef.current) return
        if (!conversationModeRef.current) setAriaStatus('Say “Hey ARIA”')
        if (restartTimerRef.current) window.clearTimeout(restartTimerRef.current)
        const restartWhenReady = () => {
          if (!wakeEnabledRef.current) return
          if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
            restartTimerRef.current = window.setTimeout(restartWhenReady, 400)
            return
          }
          restartTimerRef.current = window.setTimeout(() => {
            if (wakeEnabledRef.current) {
              try { listen() } catch { setAriaError('Could not restart voice listening. Toggle Hey ARIA off and on to retry.') }
            }
          }, 350)
        }
        restartWhenReady()
      }
      try { recognition.start() } catch {
        setListening(false)
        if (wakeEnabledRef.current) {
          setAriaError('The microphone could not start. Check permission, then toggle Hey ARIA off and on.')
          setAriaStatus('Unable to start')
        }
      }
    }
    listen()
  }
  useEffect(() => {
    return () => {
      wakeEnabledRef.current = false
      conversationModeRef.current = false
      clearConversationTimers()
      try { recognitionRef.current?.stop() } catch {}
    }
  }, [])

  function shiftDate(amount) {
    const d = new Date(selectedDate + 'T12:00:00')
    d.setDate(d.getDate() + amount)
    setSelectedDate(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`)
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F5F0E8] text-[#171411]">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(244,81,30,.07),transparent_38%)]"/>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[270px] flex-col border-r border-white/10 bg-[#171411] p-6 text-[#F5F0E8] lg:flex">
        <a href="/" className="mb-12 flex items-center gap-3 font-display text-base font-bold tracking-[.13em]"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#F4511E] text-sm text-white">25</span><span>THE 25TH HOUR</span></a>
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[.24em] text-white/40">Your workspace</p>
        <nav className="flex-1 space-y-1">
          {navItems.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => setActive(item.id)} className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-3.5 text-left text-[13px] font-medium transition-all duration-300 ${active === item.id ? 'bg-[#F4511E] text-white shadow-[0_10px_30px_-12px_rgba(244,81,30,.8)]' : 'text-white/55 hover:bg-white/10 hover:text-white'}`}><Icon size={18}/>{item.label}</button> })}
        </nav>
        <a href="/" className="mt-5 flex items-center gap-2 rounded-xl px-3.5 py-3 text-sm text-white/50 transition hover:bg-white/10 hover:text-white"><ArrowLeft size={17}/> Back to website</a>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-black/10 bg-[#F5F0E8]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <a href="/" className="flex items-center gap-2 font-display text-sm font-bold tracking-widest lg:hidden"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#F4511E] text-white">25</span> THE 25TH HOUR</a>
          <div className="hidden items-center gap-2 text-[10px] font-bold uppercase tracking-[.24em] text-[#8A8077] lg:flex"><span className="h-px w-7 bg-[#F4511E]"/> PERSONAL COMMAND CENTRE</div>
          <div className="flex items-center gap-3"><span className="hidden text-[11px] text-[#766C63] sm:block">Saved on this device</span><div className="grid h-10 w-10 place-items-center rounded-full bg-[#171411] text-sm font-semibold text-[#F5F0E8] ring-2 ring-[#F4511E]/20">A</div></div>
        </header>

        <main className="relative mx-auto max-w-[1440px] p-4 pb-28 sm:p-8 lg:px-10 lg:py-10">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-3xl">
              <p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.25em] text-[#8A8077]"><span className="h-px w-9 bg-[#F4511E]"/>{formatDate(selectedDate)} <span className="text-[#C0B4A8]">/</span> MAKE IT COUNT</p>
              <h1 className="font-display text-[clamp(2.8rem,6vw,5.6rem)] font-bold leading-[.9] tracking-[-.075em] text-[#171411]">{active === 'overview' ? <>MAKE TODAY<br/><span className="text-[#F4511E]">COUNT.</span></> : currentNav?.label}</h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#766C63] sm:text-base">{active === 'overview' ? 'A little progress every day adds up to extraordinary things. Make room for what matters.' : 'Plan your time and make meaningful progress.'}</p>
            </div>
            {(active === 'overview' || active === 'tasks') && <button onClick={openCreate} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F4511E] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgba(244,81,30,.75)] transition hover:-translate-y-0.5 hover:bg-[#D9410D]"><Plus size={17}/> Add a task <span className="ml-2 text-white/60">↗</span></button>}
          </div>

          {active === 'overview' && tasks.length===0 && <section className="mb-7 rounded-[1.6rem] border border-[#F4511E]/25 bg-[#F4511E]/5 p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-4"><div className="max-w-xl"><p className="mb-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#F4511E]">Your first step starts here</p><h2 className="font-display text-2xl font-semibold">Welcome to your 25th Hour.</h2><p className="mt-2 text-sm leading-relaxed text-[#766C63]">Start with one task you have been postponing. Give it a time, choose your focus and track the session when you're ready.</p></div><button onClick={openCreate} className="rounded-full bg-[#F4511E] px-5 py-3 text-sm font-semibold text-white">Create your first task ↗</button></div></section>}
          {active === 'overview' && <section className="mb-7 rounded-[1.6rem] border border-black/10 bg-white/85 p-5 shadow-[0_18px_45px_-35px_rgba(23,20,17,.35)] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="mb-1 text-[10px] font-bold uppercase tracking-[.2em] text-[#F4511E]">Your focus, right now</p><h2 className="font-display text-xl font-semibold">Turn a plan into real progress.</h2><p className="mt-1 text-xs text-[#766C63]">Choose a task and track the time you actually spend on it.</p></div><span className="rounded-full bg-[#F4511E]/10 px-3 py-1.5 text-xs font-semibold text-[#F4511E]">{focusSession?.running?'Session running':focusSession?'Session paused':'Ready to focus'}</span></div>
            {focusSession ? <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#171411] p-4 text-[#F5F0E8]"><div><p className="text-xs text-white/50">Current session</p><p className="mt-1 font-semibold">{focusSession.taskTitle}</p><p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#FF8A60]">{formatDuration(liveElapsed)}</p></div><div className="flex flex-wrap gap-2">{focusSession.running?<button onClick={pauseFocusSession} className="inline-flex items-center gap-2 rounded-full bg-[#F4511E] px-4 py-2.5 text-sm font-semibold text-white"><Pause size={15}/> Pause</button>:<button onClick={resumeFocusSession} className="inline-flex items-center gap-2 rounded-full bg-[#F4511E] px-4 py-2.5 text-sm font-semibold text-white"><Play size={15}/> Resume</button>}<button onClick={finishFocusSession} className="rounded-full border border-white/20 px-4 py-2.5 text-sm text-white">Finish & save</button><button onClick={resetFocusSession} aria-label="Discard focus session" className="rounded-full border border-white/20 p-2 text-white/70"><RotateCcw size={15}/></button></div></div> : <div className="mt-5 flex flex-col gap-3 sm:flex-row"><select id="focus-task" className="min-w-0 flex-1 rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm" defaultValue=""><option value="" disabled>Choose a task to focus on</option>{sortedTasks.filter(task=>!task.done).map(task=><option key={task.id} value={task.id}>{task.title}</option>)}</select><button onClick={()=>{const el=document.getElementById('focus-task');const task=tasks.find(t=>t.id===el?.value);startFocusSession(task)}} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F4511E] px-5 py-3 text-sm font-semibold text-white"><Play size={15}/> Start tracking</button></div>}
            {focusSession&&<p className="mt-3 text-xs text-[#766C63]">Tracked time is saved when you pause or finish. Keep this dashboard open while a session runs.</p>}
          </section>}
          {active === 'overview' && <section className="relative mb-8 overflow-hidden rounded-[1.8rem] bg-[#171411] px-6 py-7 text-[#F5F0E8] shadow-[0_28px_65px_-35px_rgba(0,0,0,.5)] sm:px-9 sm:py-9">
            <div aria-hidden className="absolute -right-12 -top-24 h-72 w-72 rounded-full bg-[#F4511E]/20 blur-3xl"/>
            <div aria-hidden className="absolute right-12 top-1/2 -translate-y-1/2 font-display text-[11rem] font-bold leading-none tracking-[-.12em] text-white/[.045] sm:right-24 sm:text-[15rem]">25</div>
            <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.24em] text-[#FF9A73]"><span className="h-px w-7 bg-[#F4511E]"/> YOUR TIME. YOUR DIRECTION.</p>
                <h2 className="font-display text-3xl font-bold leading-[.95] tracking-[-.055em] sm:text-4xl">Make space for<br/><span className="text-[#FF8A60]">what matters.</span></h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55">One focused day can move a dream forward. Start with the next meaningful thing.</p>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.06] px-5 py-4 backdrop-blur-sm">
                <div className="grid h-12 w-12 place-items-center rounded-full border border-[#F4511E]/50 bg-[#F4511E]/10 font-display text-xl font-bold text-[#FF8A60]">25</div>
                <div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-white/40">Beyond 24</p><p className="mt-1 text-sm font-semibold">Beyond limits.</p></div>
              </div>
            </div>
          </section>}
          {(active === 'overview' || active === 'tasks') && <>
            {active === 'overview' && <>
              <div className="mb-8 grid gap-4 sm:grid-cols-3"><Stat label="Tasks today" value={todaysTasks.length} icon={ListTodo}/><Stat label="Completed" value={completed} icon={CheckCircle2}/><Stat label="Pending" value={pending} icon={Clock3}/></div>
              <section className="mb-8 rounded-2xl border border-black/10 bg-white/85 p-5 sm:p-6">
                <div className="mb-3 flex items-center justify-between"><div><h2 className="font-display text-lg font-semibold">Daily progress</h2><p className="mt-1 text-sm text-[#766C63]">{completed} of {todaysTasks.length} tasks completed</p></div><span className="font-display text-2xl font-bold text-[#F4511E]">{progress}%</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-[#EAE1D6]"><div className="h-full rounded-full bg-[#F4511E] transition-all" style={{width:progress+'%'}}/></div>
              </section>
            </>}
            <section className="rounded-2xl border border-black/10 bg-[#EAE1D6]/50 p-5 sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div><h2 className="font-display text-xl font-semibold">{active === 'overview' ? 'Daily timeline' : 'Task manager'}</h2><p className="mt-1 text-sm text-[#766C63]">{active === 'overview' ? 'Your selected day, arranged by start time.' : 'Create, edit, filter and complete your tasks.'}</p></div>
                <div className="flex items-center gap-2"><button onClick={() => shiftDate(-1)} aria-label="Previous day" className="rounded-lg border border-black/10 p-2 hover:bg-black/5"><ChevronLeft size={17}/></button><input aria-label="Choose date" type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="min-w-0 rounded-lg border border-black/10 bg-[#F5F0E8] px-2 py-2 text-xs text-[#171411]"/><button onClick={() => shiftDate(1)} aria-label="Next day" className="rounded-lg border border-black/10 p-2 hover:bg-black/5"><ChevronRight size={17}/></button></div>
              </div>
              {active === 'tasks' && <div className="mb-5 flex flex-wrap gap-2">{[['all','All'],['today','Today'],['upcoming','Upcoming'],['completed','Completed'],['overdue','Overdue']].map(([id,label]) => <button key={id} onClick={() => setFilter(id)} className={`rounded-full px-3 py-2 text-xs transition ${filter===id ? 'bg-[#F4511E] text-white shadow-sm' : 'border border-black/10 bg-white/50 text-[#766C63] hover:border-[#F4511E]/40 hover:text-[#171411]'}`}>{label}</button>)}</div>}
              {active === 'overview' ? <TaskList tasks={todaysTasks} onToggle={toggleTask} onEdit={openEdit} onDelete={deleteTask} trackedSeconds={trackedSeconds} empty="Nothing scheduled for this day yet. Add a task to shape your day."/> : <TaskList tasks={visibleTasks} onToggle={toggleTask} onEdit={openEdit} onDelete={deleteTask} empty="No tasks match this view. Add a task to get started."/>}
            </section>
            {active === 'overview' && <div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border border-black/10 bg-[#EAE1D6]/50 p-5"><div className="mb-2 flex items-center gap-2 text-[#F4511E]"><CalendarCheck size={18}/><span className="text-sm font-semibold">Plan your day</span></div><p className="text-sm text-[#766C63]">Use My Day to review upcoming tasks, adjust your schedule and keep priorities visible.</p><button onClick={() => setActive('tasks')} className="mt-4 text-sm text-[#F4511E] hover:text-white">Open task manager →</button></div><div className="rounded-2xl border border-black/10 bg-[#EAE1D6]/50 p-5"><div className="mb-2 flex items-center gap-2 text-[#F4511E]"><AlarmClock size={18}/><span className="text-sm font-semibold">25th Hour plan</span></div><p className="text-sm text-[#766C63]">{extra.enabled ? `Your focus intention: ${extra.goal}` : 'Reserve a symbolic 60-minute focus block for a personal goal.'}</p><button onClick={() => setActive('extra')} className="mt-4 text-sm text-[#F4511E] hover:text-white">Manage extra hour →</button></div></div>}
          </>}

          {active === 'future' && <section className="space-y-6">
            <div className="relative overflow-hidden rounded-[1.7rem] bg-[#171411] p-6 text-[#F5F0E8] sm:p-9"><div aria-hidden className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[#F4511E]/20 blur-3xl"/><div className="relative max-w-2xl"><p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.22em] text-[#FF9A73]"><Telescope size={14}/> A note from the person you're becoming</p><h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">Meet your<br/><span className="text-[#FF8A60]">Future Me.</span></h2><p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60">Explore a possible future shaped by the habits you choose today. This is a motivational projection, not a guaranteed prediction.</p></div></div>
            <div className="grid gap-5 xl:grid-cols-[1fr_.9fr]">
              <form onSubmit={saveFutureMe} className="rounded-2xl border border-black/10 bg-white/80 p-5 sm:p-6"><div className="mb-5 flex items-center gap-2"><Target size={18} className="text-[#F4511E]"/><h3 className="font-display text-xl font-semibold">Design your future</h3></div><label className="mb-2 block text-sm text-[#766C63]" htmlFor="future-goal">What would you like to achieve?</label><input id="future-goal" required value={futureMe.goal} onChange={e=>setFutureMe(v=>({...v,goal:e.target.value}))} placeholder="e.g. Become confident in React" className="mb-4 w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm"/><label className="mb-2 block text-sm text-[#766C63]" htmlFor="future-current">Your current habit</label><input id="future-current" value={futureMe.currentHabit} onChange={e=>setFutureMe(v=>({...v,currentHabit:e.target.value}))} className="mb-4 w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm"/><label className="mb-2 block text-sm text-[#766C63]" htmlFor="future-habit">The habit you want to build</label><input id="future-habit" value={futureMe.habit} onChange={e=>setFutureMe(v=>({...v,habit:e.target.value}))} className="mb-4 w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm"/><div className="mb-2 flex items-center justify-between"><label className="text-sm text-[#766C63]" htmlFor="future-minutes">Daily commitment</label><strong className="text-sm text-[#F4511E]">{futureMe.dailyMinutes} min/day</strong></div><input id="future-minutes" type="range" min="10" max="180" step="5" value={futureMe.dailyMinutes} onChange={e=>setFutureMe(v=>({...v,dailyMinutes:Number(e.target.value)}))} className="mb-5 w-full accent-[#F4511E]"/><button className="w-full rounded-full bg-[#F4511E] px-5 py-3 text-sm font-semibold text-white">Save my future goal</button></form>
              <div className="space-y-5"><section className="rounded-2xl border border-black/10 bg-white/80 p-5"><div className="mb-4 flex items-center justify-between gap-3"><h3 className="font-display text-xl font-semibold">Your possible timeline</h3><span className="text-xs text-[#766C63]">What if?</span></div><div className="grid grid-cols-3 gap-2">{[30,90,365].map(days=><button key={days} onClick={()=>{setFutureHorizon(days);setFutureMessage(false)}} className={`rounded-xl px-2 py-3 text-sm font-semibold ${futureHorizon===days?'bg-[#F4511E] text-white':'border border-black/10 text-[#766C63]'}`}>{days} days</button>)}</div><div className="my-6 rounded-2xl bg-[#171411] p-5 text-[#F5F0E8]"><p className="text-xs text-white/55">Meet me in {futureHorizon} days</p><p className="mt-2 font-display text-4xl font-bold text-[#FF8A60]">{projectedHours} hours</p><p className="mt-1 text-xs text-white/55">of focused effort if you practise {futureMe.dailyMinutes} minutes every day</p></div><div className="space-y-4">{futureMilestones.map(item=><div key={item.day} className="flex gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#F4511E]/10 text-xs font-bold text-[#F4511E]">{item.day}</span><div><p className="text-sm font-semibold">{item.label}</p><p className="text-xs text-[#766C63]">Day {item.day} · A suggested checkpoint for {futureMe.goal||'your goal'}</p></div></div>)}</div><button onClick={()=>setFutureMessage(v=>!v)} className="mt-6 w-full rounded-full border border-[#F4511E]/30 px-4 py-3 text-sm font-semibold text-[#F4511E] hover:bg-[#F4511E] hover:text-white">Meet me in {futureHorizon} days ↗</button>{futureMessage&&<blockquote className="mt-4 rounded-xl bg-[#F4511E]/5 p-4 text-sm leading-relaxed text-[#766C63]">“Hey, it's you from {futureHorizon} days ahead. You kept showing up for {futureMe.goal||'your goals'}. Those {futureMe.dailyMinutes} minutes became {projectedHours} hours of practice. Keep going — the small promises mattered.”<p className="mt-2 text-xs font-semibold text-[#F4511E]">— Your possible future self</p></blockquote>}</section>
              <section className="rounded-2xl border border-black/10 bg-white/80 p-5"><div className="mb-3 flex items-center gap-2"><CalendarClock size={18} className="text-[#F4511E]"/><h3 className="font-display text-lg font-semibold">Reality check</h3></div><p className="text-sm text-[#766C63]">Your projection assumes the daily commitment happens consistently. Your actual focus time tracked so far is <strong className="text-[#171411]">{formatDuration(totalTracked)}</strong>. Compare that with your intended habit and adjust the plan as life changes.</p></section></div>
            </div>
            <p className="text-[11px] leading-relaxed text-[#8A8077]">Future Me uses simple arithmetic based on your chosen daily minutes. Milestones and messages are illustrative prompts, not AI-generated predictions or promises of achievement.</p>
          </section>}

          {active === 'missed' && <section className="space-y-6">
            <div className="relative overflow-hidden rounded-[1.7rem] bg-[#171411] p-6 text-[#F5F0E8] sm:p-8">
              <div aria-hidden className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#F4511E]/20 blur-3xl"/>
              <div className="relative grid gap-6 md:grid-cols-[1.2fr_.8fr] md:items-end">
                <div><p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.22em] text-[#FF9A73]"><AlertTriangle size={14}/> Learn from the time that slipped away</p><h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Every missed plan<br/><span className="text-[#FF8A60]">has a lesson.</span></h2><p className="mt-3 max-w-lg text-sm leading-relaxed text-white/60">Review unfinished activities, understand what got in the way and make a practical recovery plan. Only tasks past their scheduled end time appear here.</p></div>
                <div className="grid grid-cols-2 gap-3"><div className="rounded-2xl border border-white/10 bg-white/[.06] p-4"><p className="text-xs text-white/55">Unreviewed</p><p className="mt-2 font-display text-3xl font-bold text-[#FF8A60]">{missedTasks.length}</p></div><div className="rounded-2xl border border-white/10 bg-white/[.06] p-4"><p className="text-xs text-white/55">Time reviewed</p><p className="mt-2 font-display text-3xl font-bold text-[#FF8A60]">{Math.floor(missedMinutes/60)}h {missedMinutes%60}m</p></div></div>
              </div>
            </div>
            <div className="grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
              <section className="rounded-2xl border border-black/10 bg-white/80 p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between gap-3"><div><h3 className="font-display text-xl font-semibold">Needs your reflection</h3><p className="mt-1 text-xs text-[#766C63]">Select the main reason, then record it.</p></div><span className="rounded-full bg-[#F4511E]/10 px-3 py-1 text-xs font-semibold text-[#F4511E]">{missedTasks.length} to review</span></div>
                {missedTasks.length ? <div className="space-y-3">{missedTasks.map(task=><article key={task.id} className="rounded-xl border border-black/10 bg-[#F5F0E8] p-4"><div className="flex flex-wrap items-start justify-between gap-2"><div><h4 className="font-semibold">{task.title}</h4><p className="mt-1 text-xs text-[#766C63]">{formatDate(task.date)} · {formatTime(task.start)}–{formatTime(task.end)} · {task.category}</p></div><span className="rounded-full bg-[#F4511E]/10 px-2.5 py-1 text-[10px] font-semibold text-[#F4511E]">{Math.max(0,Math.round((new Date(task.date+'T'+task.end)-new Date(task.date+'T'+task.start))/60000))} min planned</span></div><div className="mt-4 flex flex-col gap-3 sm:flex-row"><select aria-label={`Reason for missing ${task.title}`} value={missedReasonDrafts[task.id]||''} onChange={e=>setMissedReasonDrafts(v=>({...v,[task.id]:e.target.value}))} className="min-w-0 flex-1 rounded-xl border border-black/10 bg-white px-3 py-3 text-sm"><option value="">What got in the way?</option>{missedReasons.map(reason=><option key={reason}>{reason}</option>)}</select><button onClick={()=>recordMissedTask(task)} disabled={!missedReasonDrafts[task.id]} className="rounded-full bg-[#F4511E] px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">Record reason</button></div></article>)}</div> : <div className="rounded-xl border border-dashed border-black/15 px-5 py-10 text-center"><CheckCircle2 size={30} className="mx-auto mb-3 text-[#F4511E]"/><h4 className="font-display text-lg font-semibold">You're all caught up.</h4><p className="mt-1 text-sm text-[#766C63]">No overdue unfinished tasks need a review right now.</p></div>}
              </section>
              <div className="space-y-5">
                <section className="rounded-2xl border border-black/10 bg-white/80 p-5"><div className="mb-4 flex items-center gap-2"><TrendingUp size={18} className="text-[#F4511E]"/><h3 className="font-display text-lg font-semibold">Reason patterns</h3></div><div className="mb-4 flex gap-2"><button onClick={()=>setMissedPeriod('week')} className={`rounded-full px-3 py-1.5 text-xs ${missedPeriod==='week'?'bg-[#F4511E] text-white':'border border-black/10 text-[#766C63]'}`}>7 days</button><button onClick={()=>setMissedPeriod('month')} className={`rounded-full px-3 py-1.5 text-xs ${missedPeriod==='month'?'bg-[#F4511E] text-white':'border border-black/10 text-[#766C63]'}`}>30 days</button></div><p className="mb-4 text-xs text-[#766C63]">Recorded reasons from the last {periodDays} days.</p>{reasonCounts.length?<div className="space-y-4">{reasonCounts.map(item=><div key={item.reason}><div className="mb-1 flex justify-between gap-3 text-xs"><span>{item.reason}</span><strong>{item.count}</strong></div><div className="h-2 overflow-hidden rounded-full bg-[#EAE1D6]"><div className="h-full rounded-full bg-[#F4511E]" style={{width:`${Math.max(8,item.count/Math.max(...reasonCounts.map(x=>x.count))*100)}%`}}/></div></div>)}</div>:<p className="text-sm text-[#766C63]">Your reason comparison will appear after you record a missed opportunity.</p>}</section>
                <section className="rounded-2xl border border-[#F4511E]/20 bg-[#F4511E]/5 p-5"><div className="mb-3 flex items-center gap-2"><Lightbulb size={18} className="text-[#F4511E]"/><h3 className="font-display text-lg font-semibold">A tip for next time</h3></div><p className="text-sm leading-relaxed text-[#766C63]">{recurringReason? `“${recurringReason}” has appeared more than once recently. Try protecting a smaller focused block and removing one likely obstacle before you begin.`:reasonCounts[0]?.reason==='Distractions'?'Try a 25-minute focus block: silence notifications, close unrelated tabs and keep one task visible.':reasonCounts[0]?.reason==='Lack of preparation'?'Before the next session, write down the first tiny action and prepare the materials you need.':reasonCounts[0]?.reason==='Unexpected work'?'Add buffer time around important tasks and keep one flexible recovery slot in your week.':reasonCounts[0]?.reason==='Low priority'?'Choose one meaningful outcome for the day and schedule it before lower-priority activities.':reasonCounts[0]?.reason==='Poor time management'?'Estimate task duration honestly and schedule a small buffer between activities.':'Start by recording a reason for a missed task. Your history will help surface a more useful prevention tip.'}</p></section>
              </div>
            </div>
            <section className="rounded-2xl border border-black/10 bg-white/80 p-5 sm:p-6"><div className="mb-4 flex items-center gap-2"><History size={18} className="text-[#F4511E]"/><h3 className="font-display text-xl font-semibold">Missed opportunity history</h3></div>{missedRecords.length?<div className="space-y-3">{missedRecords.slice(0,30).map(record=><article key={record.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/5 bg-[#F5F0E8] p-4"><div className="min-w-0"><h4 className="truncate text-sm font-semibold">{record.title}</h4><p className="mt-1 text-xs text-[#766C63]">{record.reason} · {record.durationMinutes} min planned · {formatDate(record.plannedDate)}</p></div><div className="flex items-center gap-2">{record.recovered?<span className="rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-700">Rescheduled</span>:<button onClick={()=>recoverOpportunity(record)} className="inline-flex items-center gap-2 rounded-full border border-[#F4511E]/30 px-3 py-2 text-xs font-semibold text-[#F4511E] hover:bg-[#F4511E] hover:text-white"><RefreshCw size={13}/> Reschedule tomorrow</button>}</div></article>)}</div>:<p className="text-sm text-[#766C63]">Your reviewed opportunities will be saved here for future comparison.</p>}</section>
            <p className="text-[11px] leading-relaxed text-[#8A8077]">Analysis is based on tasks stored in this browser. Planned time is an estimate from each task's scheduled start and end. The analyzer does not infer personal reasons; you choose the reason yourself.</p>
          </section>}

          {active === 'extra' && <section className="max-w-2xl rounded-2xl border border-black/10 bg-white/80 p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-3"><Clock3 className="text-[#F4511E]" size={25}/><h2 className="font-display text-xl font-semibold">Your optional 25th Hour</h2></div>
            <p className="mb-6 text-sm leading-relaxed text-[#766C63]">Set aside a symbolic 60-minute focus block for something meaningful. This is a planning concept, not an actual extra hour added to the day. Keep it separate from your real-world schedule.</p>
            <label className="flex items-center justify-between rounded-xl border border-black/10 p-4"><span className="text-sm font-medium">Enable my 25th Hour plan</span><input type="checkbox" checked={extra.enabled} onChange={e => setExtra(v => ({...v,enabled:e.target.checked}))} className="h-5 w-5 accent-[#F4511E]"/></label>
            {extra.enabled && <div className="mt-5"><label className="mb-2 block text-sm text-[#766C63]" htmlFor="extra-goal">What will you focus on?</label><input id="extra-goal" value={extra.goal} onChange={e => setExtra(v => ({...v,goal:e.target.value}))} className="w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm outline-none focus:border-[#F4511E]"/><p className="mt-3 text-sm text-[#F4511E]">60-minute intention: {extra.goal || 'Your chosen goal'}</p></div>}
          </section>}

          {active === 'aria' && <section className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(260px,.8fr)]">
            <div className="flex min-h-[560px] flex-col overflow-hidden rounded-2xl border border-black/10 bg-white/80">
              <div className="flex items-center justify-between border-b border-black/10 p-5"><div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-[#F4511E]/15 text-[#F4511E]"><Sparkles size={22}/></div><div><h2 className="font-display text-lg font-semibold">ARIA</h2><p className="text-xs text-[#766C63]">Adaptive Resource & Intelligent Assistant · Local demo</p></div></div><div className="flex items-center gap-2"><button onClick={()=>setVoiceEnabled(v=>!v)} aria-label="Toggle spoken replies" className={`rounded-lg border p-2 ${voiceEnabled?'border-[#F4511E]/50 text-[#F4511E]':'border-black/10 text-[#766C63]'}`}>{voiceEnabled?<Volume2 size={18}/>:<VolumeX size={18}/>}</button><button onClick={()=>ariaAlwaysOn?stopWakePhrase():startWakePhrase()} aria-pressed={ariaAlwaysOn} className={`rounded-lg border px-3 py-2 text-xs font-semibold ${ariaAlwaysOn?'border-[#F4511E] bg-[#F4511E] text-white':'border-black/10 text-[#766C63]'}`}>{ariaAlwaysOn?'Hey ARIA · Stop':'Enable Hey ARIA'}</button></div></div>
              <div className="border-b border-black/10 bg-[#F5F0E8] px-5 py-3"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-semibold text-[#37312B]">{ariaAlwaysOn ? (listening ? (conversationModeRef.current ? 'Conversation active · ARIA is listening' : 'Listening for “Hey ARIA”') : ariaStatus) : ariaStatus}</p><span className="text-[10px] text-[#766C63]">Wake phrase: “Hey ARIA”</span></div>{ariaError&&<p role="alert" className="mt-2 text-xs leading-relaxed text-red-700">{ariaError}</p>}</div>
              <div className="flex-1 space-y-4 overflow-y-auto p-5" aria-live="polite">{chat.map((item,index)=><div key={index} className={`flex gap-3 ${item.role==='user'?'justify-end':''}`}>{item.role==='assistant'&&<div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#F4511E]/15 text-[#F4511E]"><Bot size={17}/></div>}<div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${item.role==='user'?'bg-[#F4511E] text-white':'border border-black/10 bg-[#F5F0E8]/70 text-[#37312B]'}`}>{item.text}</div>{item.role==='user'&&<div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 text-[#766C63]"><User size={17}/></div>}</div>)}{ariaBusy&&<p className="pl-11 text-xs text-[#766C63]">ARIA is thinking…</p>}</div>
              <form onSubmit={e=>{e.preventDefault();sendMessage()}} className="flex items-center gap-2 border-t border-black/10 p-4"><button type="button" onClick={startVoice} aria-label="Use one-time voice input" className={`rounded-xl border p-3 ${listening?'border-red-400 text-red-500':'border-black/10 text-[#766C63] hover:text-[#F4511E]'}`}><Mic size={18}/></button><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Ask ARIA or give a task command…" className="min-w-0 flex-1 rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm outline-none focus:border-[#F4511E]"/><button type="submit" disabled={!message.trim()||ariaBusy} aria-label="Send message" className="rounded-xl bg-[#F4511E] p-3 text-white disabled:opacity-40"><Send size={18}/></button></form>
            </div>
            <div className="space-y-4"><div className="rounded-[1.4rem] border border-black/10 bg-white/80 p-6 shadow-[0_18px_45px_-35px_rgba(0,0,0,.35)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_50px_-35px_rgba(0,0,0,.4)]"><h3 className="mb-3 font-display font-semibold">Try asking ARIA</h3><div className="space-y-2">{['Plan my day','What tasks do I have today?','Add a React practice session at 7 pm','How much free time do I have?','Help — what can you do?'].map(q=><button key={q} onClick={()=>sendMessage(q)} className="w-full rounded-xl border border-black/10 px-3 py-3 text-left text-xs text-[#766C63] transition hover:border-[#F4511E]/50 hover:text-white">{q}</button>)}</div></div>
              <div className="rounded-2xl border border-black/10 bg-white/80 p-5"><div className="mb-3 flex items-center gap-2 text-[#F4511E]"><CalendarDays size={18}/><h3 className="font-display font-semibold text-[#171411]">Today's snapshot</h3></div><p className="text-3xl font-bold">{sortedTasks.filter(t=>t.date===todayISO()&&!t.done).length}<span className="ml-2 text-sm font-normal text-[#766C63]">pending tasks</span></p><p className="mt-2 text-xs leading-relaxed text-[#766C63]">ARIA uses the tasks saved in this browser to answer schedule questions.</p></div>
              <p className="px-1 text-[11px] leading-relaxed text-[#766C63]">Demo limitation: ARIA currently uses local command logic and your browser's speech features. It is not connected to a live AI service or cloud account.</p>
              <p className="px-1 text-[11px] leading-relaxed text-[#766C63]">Say “Hey ARIA” once to start a conversation, then give multiple commands without repeating the wake phrase. Say “Goodbye ARIA” to return to wake-word mode, or leave it idle for 25 seconds. The microphone and browser speech recognition stay active only while this dashboard is open. Recognition support varies by browser and may use an online speech service; it is not guaranteed to work offline or while the tab is closed. You can turn it off at any time.</p>
            </div>
          </section>}
          {active === 'learning' && <section className="space-y-5">
            {!roadmap ? <div className="max-w-3xl rounded-2xl border border-black/10 bg-white/80 p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-xl bg-[#F4511E]/15 text-[#F4511E]"><GraduationCap size={24}/></div><div><h2 className="font-display text-xl font-semibold">Build your learning roadmap</h2><p className="mt-1 text-sm text-[#766C63]">Turn a learning goal into a simple, trackable path.</p></div></div>
              <div className="grid gap-4 sm:grid-cols-2"><div><label htmlFor="roadmap-track" className="mb-2 block text-sm text-[#766C63]">What do you want to learn?</label><select id="roadmap-track" value={roadmapTrack} onChange={e=>setRoadmapTrack(e.target.value)} className="w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm">{Object.keys(roadmapTemplates).map(track=><option key={track}>{track}</option>)}</select></div><div><label htmlFor="roadmap-pace" className="mb-2 block text-sm text-[#766C63]">Target pace</label><select id="roadmap-pace" value={roadmapPace} onChange={e=>setRoadmapPace(e.target.value)} className="w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm">{['2 weeks','4 weeks','6 weeks','8 weeks'].map(pace=><option key={pace}>{pace}</option>)}</select></div></div>
              <div className="mt-5 rounded-xl border border-black/10 bg-[#F5F0E8]/60 p-4"><p className="text-sm font-medium">Your roadmap will include</p><ul className="mt-2 space-y-2 text-xs text-[#766C63]"><li>• Four progressive learning milestones</li><li>• Learning outcomes and free reference resources</li><li>• Progress tracking and task scheduling</li></ul></div>
              <button onClick={createRoadmap} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F4511E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#FF9A73]"><Sparkles size={17}/> Generate my roadmap</button>
              <p className="mt-4 text-[11px] leading-relaxed text-[#766C63]">This starter roadmap uses curated templates and public learning resources. It is not generated by a live AI service. Your progress is saved in this browser.</p>
            </div> : <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white/80 p-5 sm:p-6"><div><p className="text-xs uppercase tracking-wider text-[#F4511E]">Your learning path · {roadmap.pace}</p><h2 className="mt-1 font-display text-2xl font-semibold">{roadmap.track}</h2><p className="mt-1 text-sm text-[#766C63]">Small, consistent steps build lasting skills.</p></div><button onClick={()=>setRoadmap(null)} className="inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-xs text-[#766C63] hover:text-white"><RotateCcw size={14}/> Create another</button></div>
              <div className="rounded-2xl border border-black/10 bg-white/80 p-5"><div className="mb-3 flex items-center justify-between"><div><p className="font-semibold">Roadmap progress</p><p className="mt-1 text-xs text-[#766C63]">{roadmap.steps.filter(s=>s.done).length} of {roadmap.steps.length} milestones completed</p></div><span className="font-display text-2xl font-bold text-[#F4511E]">{Math.round(roadmap.steps.filter(s=>s.done).length/roadmap.steps.length*100)}%</span></div><div className="h-2 overflow-hidden rounded-full bg-[#EAE1D6]"><div className="h-full rounded-full bg-[#F4511E] transition-all" style={{width:`${roadmap.steps.filter(s=>s.done).length/roadmap.steps.length*100}%`}}/></div></div>
              <div className="grid gap-4 md:grid-cols-2">{roadmap.steps.map((step,index)=><article key={step.id} className="rounded-2xl border border-black/10 bg-white/80 p-5"><div className="mb-4 flex items-center justify-between"><span className="rounded-full bg-[#F4511E]/15 px-3 py-1 text-xs text-[#F4511E]">Week {step.week}</span>{step.done&&<span className="inline-flex items-center gap-1 text-xs text-[#F4511E]"><Trophy size={14}/> Completed</span>}</div><h3 className="font-display text-lg font-semibold">{index+1}. {step.title}</h3><p className="mt-2 min-h-10 text-sm leading-relaxed text-[#766C63]">{step.outcome}</p><a href={step.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-[#F4511E] hover:text-white"><BookOpen size={15}/>{step.resource}<ExternalLink size={13}/></a><div className="mt-5 flex flex-wrap gap-2"><button onClick={()=>toggleRoadmapStep(step.id)} className={`rounded-full px-3 py-2 text-xs font-medium ${step.done?'border border-black/15 text-[#766C63]':'bg-[#F4511E] text-white'}`}>{step.done?'Mark incomplete':'Mark complete'}</button><button onClick={()=>addRoadmapTask(step)} className="rounded-full border border-black/15 px-3 py-2 text-xs text-[#766C63] hover:text-white">Add study task</button></div></article>)}</div>
              <p className="text-xs text-[#766C63]">Resources open on their official websites. Milestone progress is stored locally on this device.</p>
            </div>}
          </section>}
          {active === 'dreams' && <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-display text-xl font-semibold">Make room for what matters.</h2><p className="mt-1 text-sm text-[#766C63]">Turn your biggest ambitions into milestones you can complete.</p></div><button onClick={()=>setShowDreamForm(true)} className="inline-flex items-center gap-2 rounded-full bg-[#F4511E] px-4 py-3 text-sm font-semibold text-white"><Plus size={16}/> Add a dream</button></div>
            {dreams.length===0 ? <div className="max-w-2xl rounded-2xl border border-dashed border-black/15 bg-[#EAE1D6]/40 px-6 py-12 text-center"><Target size={32} className="mx-auto mb-3 text-[#F4511E]"/><h3 className="font-display text-xl font-semibold">Your next chapter starts here.</h3><p className="mx-auto mt-2 max-w-md text-sm text-[#766C63]">Add a dream, define a few milestones and track the progress you make over time.</p><button onClick={()=>setShowDreamForm(true)} className="mt-5 rounded-full border border-black/15 px-4 py-2 text-sm hover:border-[#F4511E]">Create your first dream</button></div> :
              <div className="grid gap-4 md:grid-cols-2">{dreams.map(dream=>{const done=dream.milestones.filter(m=>m.done).length;const total=dream.milestones.length;const percent=total?Math.round(done/total*100):0;return <article key={dream.id} className="rounded-2xl border border-black/10 bg-white/80 p-5"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="mb-2 text-xs uppercase tracking-wider text-[#F4511E]">Personal dream</p><h3 className="font-display text-xl font-semibold">{dream.title}</h3>{dream.description&&<p className="mt-2 text-sm text-[#766C63]">{dream.description}</p>}</div><button onClick={()=>deleteDream(dream.id)} aria-label="Delete dream" className="rounded-lg p-2 text-[#766C63] hover:bg-red-400/10 hover:text-red-300"><Trash2 size={16}/></button></div>
                {dream.targetDate&&<p className="mt-4 flex items-center gap-2 text-xs text-[#766C63]"><CalendarRange size={14}/> Target: {formatDate(dream.targetDate)}</p>}
                <div className="mt-5 flex items-center justify-between text-xs"><span className="text-[#766C63]">{done} of {total} milestones completed</span><span className="font-semibold text-[#F4511E]">{percent}%</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-[#EAE1D6]"><div className="h-full rounded-full bg-[#F4511E]" style={{width:percent+'%'}}/></div>
                {total>0&&<div className="mt-5 space-y-3">{dream.milestones.map(m=><label key={m.id} className="flex cursor-pointer items-start gap-3 text-sm"><input type="checkbox" checked={m.done} onChange={()=>toggleDreamMilestone(dream.id,m.id)} className="mt-0.5 h-4 w-4 accent-[#F4511E]"/><span className={m.done?'text-[#766C63] line-through':'text-[#37312B]'}>{m.title}</span></label>)}</div>}
              </article>})}</div>}
          </section>}
          {active === 'progress' && <section className="space-y-5">
            <section className="rounded-2xl border border-black/10 bg-white/80 p-5 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#F4511E]">Actual focus tracking</p><h3 className="mt-1 font-display text-xl font-semibold">Your last 7 days</h3><p className="mt-1 text-xs text-[#766C63]">Recorded focus sessions grouped by task date. No sample data.</p></div><div className="text-right"><p className="font-display text-3xl font-bold text-[#F4511E]">{formatDuration(totalTracked)}</p><p className="text-[11px] text-[#766C63]">All-time recorded focus</p></div></div>
              <div className="mt-6 grid grid-cols-7 items-end gap-2 sm:gap-4" role="img" aria-label="Actual focus time over the last seven days">{focusByDay.map(day=><div key={day.key} className="flex min-w-0 flex-col items-center gap-2"><span className="text-[10px] tabular-nums text-[#766C63]">{day.seconds?Math.round(day.seconds/60)+'m':'—'}</span><div className="flex h-32 w-full items-end overflow-hidden rounded-t-lg bg-[#EAE1D6]"><div className="w-full rounded-t-lg bg-[#F4511E]" style={{height:Math.max(day.seconds?5:0,day.seconds/maxFocusSeconds*100)+'%'}}/></div><span className="text-[10px] text-[#766C63]">{day.label}</span></div>)}</div>
              <div className="mt-4 border-t border-black/10 pt-4 text-xs text-[#766C63]">Best day: <strong className="text-[#171411]">{bestFocusDay.seconds?bestFocusDay.label+' · '+formatDuration(bestFocusDay.seconds):'No sessions recorded yet'}</strong></div>
              {!totalTracked&&<p className="mt-3 rounded-lg bg-[#F4511E]/5 p-3 text-xs text-[#766C63]">Start a focus session from Overview to build your real activity graph.</p>}
            </section>
            <div><h2 className="font-display text-xl font-semibold">Your progress, at a glance.</h2><p className="mt-1 text-sm text-[#766C63]">A clearer picture of the effort you're putting in.</p></div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat label="Total tasks" value={tasks.length} icon={ListTodo}/><Stat label="Tasks completed" value={tasks.filter(t=>t.done).length} icon={CheckCircle2}/><Stat label="Dreams in progress" value={dreams.length} icon={Target}/><Stat label="Learning milestones" value={roadmap?roadmap.steps.filter(s=>s.done).length+'/'+roadmap.steps.length:'0'} icon={GraduationCap}/></div>
            <div className="grid gap-5 lg:grid-cols-2"><section className="rounded-2xl border border-black/10 bg-white/80 p-5"><h3 className="font-display text-lg font-semibold">Task completion</h3><p className="mt-1 text-xs text-[#766C63]">Across all tasks saved on this device</p><div className="my-5 flex items-end gap-3"><span className="font-display text-4xl font-bold text-[#F4511E]">{tasks.length?Math.round(tasks.filter(t=>t.done).length/tasks.length*100):0}%</span><span className="pb-1 text-xs text-[#766C63]">{tasks.filter(t=>t.done).length} completed · {tasks.filter(t=>!t.done).length} remaining</span></div><div className="h-3 overflow-hidden rounded-full bg-[#EAE1D6]"><div className="h-full rounded-full bg-[#F4511E]" style={{width:(tasks.length?tasks.filter(t=>t.done).length/tasks.length*100:0)+'%'}}/></div></section>
              <section className="rounded-2xl border border-black/10 bg-white/80 p-5"><h3 className="font-display text-lg font-semibold">Learning progress</h3><p className="mt-1 text-xs text-[#766C63]">{roadmap?roadmap.track:'No active roadmap yet'}</p>{roadmap?<><div className="my-5 flex items-end gap-3"><span className="font-display text-4xl font-bold text-[#F4511E]">{Math.round(roadmap.steps.filter(s=>s.done).length/roadmap.steps.length*100)}%</span><span className="pb-1 text-xs text-[#766C63]">{roadmap.steps.filter(s=>s.done).length} of {roadmap.steps.length} milestones</span></div><div className="h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#F4511E]" style={{width:(roadmap.steps.filter(s=>s.done).length/roadmap.steps.length*100)+'%'}}/></div></>:<button onClick={()=>setActive('learning')} className="mt-5 text-sm text-[#F4511E]">Create a learning roadmap →</button>}</section></div>
            <section className="rounded-2xl border border-black/10 bg-white/80 p-5"><h3 className="mb-4 font-display text-lg font-semibold">Dream progress</h3>{dreams.length?<div className="space-y-4">{dreams.map(dream=>{const total=dream.milestones.length;const done=dream.milestones.filter(m=>m.done).length;return <div key={dream.id}><div className="mb-2 flex justify-between gap-3 text-sm"><span className="truncate">{dream.title}</span><span className="text-[#766C63]">{total?Math.round(done/total*100):0}%</span></div><div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#FF8A60]" style={{width:(total?done/total*100:0)+'%'}}/></div></div>})}</div>:<p className="text-sm text-[#766C63]">Your dream milestones will appear here once you add a dream.</p>}</section>
          </section>}
          {active === 'settings' && <section className="max-w-2xl space-y-5">
            <div className="rounded-2xl border border-black/10 bg-white/80 p-6 sm:p-8"><div className="mb-2 flex items-center gap-3"><Settings className="text-[#F4511E]" size={25}/><h2 className="font-display text-xl font-semibold">Workspace settings</h2></div><p className="text-sm text-[#766C63]">Choose how your workspace keeps you informed.</p>
              <div className="mt-6 rounded-xl border border-black/10 p-4"><p className="text-sm font-medium">ARIA proactive voice</p><p className="mt-1 text-xs text-[#766C63]">ARIA speaks automatically 10 minutes before and when scheduled activities begin, even when you haven't started a conversation.</p><label className="mt-3 flex items-center gap-3 text-sm text-[#37312B]"><input type="checkbox" checked={settings.proactiveVoiceEnabled !== false} onChange={e=>setSettings(v=>({...v,proactiveVoiceEnabled:e.target.checked}))} className="h-4 w-4 accent-[#F4511E]"/> Enable proactive spoken reminders</label><p className="mt-2 text-[11px] leading-relaxed text-[#766C63]">The dashboard must remain open. Your browser may require an initial user interaction before it allows spoken audio.</p></div>
              <div className="mt-6 rounded-xl border border-black/10 p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-medium">Browser task notifications</p><p className="mt-1 text-xs text-[#766C63]">Show a notification when a task with a reminder reaches its start time.</p></div><span className="rounded-full border border-black/10 px-3 py-1 text-xs text-[#766C63]">{notificationPermission==='granted'?'Permission granted':notificationPermission==='denied'?'Permission blocked':notificationPermission==='unsupported'?'Not supported':'Permission not requested'}</span></div>
                <div className="mt-4 flex flex-wrap items-center gap-3">{notificationPermission==='granted' ? <label className="flex items-center gap-3 text-sm text-[#37312B]"><input type="checkbox" checked={settings.notificationsEnabled} onChange={e=>setSettings(v=>({...v,notificationsEnabled:e.target.checked}))} className="h-4 w-4 accent-[#F4511E]"/> Enable task notifications</label> : <button onClick={enableNotifications} disabled={notificationPermission==='denied'||notificationPermission==='unsupported'} className="rounded-full bg-[#F4511E] px-4 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">{notificationPermission==='denied'?'Allow notifications in browser settings':'Enable browser notifications'}</button>}</div>
                <p className="mt-3 text-[11px] leading-relaxed text-[#766C63]">Reminders run only while this dashboard is open. Browser permission is required; background browser throttling may delay delivery. They are not guaranteed when the browser is closed.</p>
              </div>
              <div className="mt-4 rounded-xl border border-black/10 p-4"><p className="text-sm font-medium">Local workspace data</p><p className="mt-2 text-xs text-[#766C63]">{tasks.length} tasks · {dreams.length} dreams · {roadmap?'1 learning roadmap':'No learning roadmap'}</p><p className="mt-2 text-xs text-[#766C63]">Your data is saved in this browser. Cloud sync and account settings are not connected in this demo.</p></div>
            </div>
          </section>}

          {showDreamForm && <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/70 p-4"><form onSubmit={saveDream} className="my-4 w-full max-w-lg rounded-2xl border border-black/10 bg-[#EAE1D6] p-5 shadow-2xl sm:my-6 sm:p-6"><div className="mb-5 flex items-center justify-between"><h2 className="font-display text-xl font-semibold">Add a dream</h2><button type="button" onClick={()=>setShowDreamForm(false)} aria-label="Close" className="rounded-lg p-2 text-[#766C63] hover:bg-black/5"><X size={18}/></button></div><label htmlFor="dream-title" className="mb-2 block text-sm text-[#766C63]">Dream or goal</label><input id="dream-title" required value={dreamForm.title} onChange={e=>setDreamForm(v=>({...v,title:e.target.value}))} placeholder="What do you want to achieve?" className="mb-4 w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm outline-none focus:border-[#F4511E]"/><label htmlFor="dream-description" className="mb-2 block text-sm text-[#766C63]">Why does it matter? (optional)</label><textarea id="dream-description" rows="2" value={dreamForm.description} onChange={e=>setDreamForm(v=>({...v,description:e.target.value}))} placeholder="Write a short reminder to yourself..." className="mb-4 w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm"/><label htmlFor="dream-date" className="mb-2 block text-sm text-[#766C63]">Target date (optional)</label><input id="dream-date" type="date" min={todayISO()} value={dreamForm.targetDate} onChange={e=>setDreamForm(v=>({...v,targetDate:e.target.value}))} className="mb-4 w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm"/><label htmlFor="dream-milestones" className="mb-2 block text-sm text-[#766C63]">Milestones (one per line)</label><textarea id="dream-milestones" rows="4" value={dreamForm.milestones} onChange={e=>setDreamForm(v=>({...v,milestones:e.target.value}))} placeholder={'Research the goal\\nCreate a weekly plan\\nComplete the first step'} className="w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm"/><div className="mt-5 flex gap-3"><button type="button" onClick={()=>setShowDreamForm(false)} className="flex-1 rounded-full border border-black/15 px-4 py-3 text-sm">Cancel</button><button type="submit" disabled={!dreamForm.title.trim()} className="flex-1 rounded-full bg-[#F4511E] px-4 py-3 text-sm font-semibold text-white disabled:opacity-40">Save dream</button></div></form></div>}
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-start gap-1 overflow-x-auto overscroll-x-contain border-t border-black/10 bg-[#F5F0E8]/95 px-2 pt-2 pb-[max(.5rem,env(safe-area-inset-bottom))] text-[#171411] shadow-[0_-12px_40px_-28px_rgba(0,0,0,.4)] backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">{navItems.map(item => {const Icon=item.icon;return <button key={item.id} onClick={()=>setActive(item.id)} aria-label={item.label} className={`flex min-w-[64px] shrink-0 flex-col items-center gap-1 rounded-xl px-2 py-1 text-[10px] ${active===item.id?'bg-[#F4511E]/10 text-[#F4511E]':'text-[#766C63]'}`}><Icon size={19}/><span className="max-w-16 truncate">{item.label}</span></button>})}</nav>

      {showForm && <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/70 p-4" onMouseDown={e => {if(e.target===e.currentTarget)setShowForm(false)}}>
        <form onSubmit={saveTask} className="my-6 w-full max-w-lg rounded-2xl border border-black/10 bg-[#EAE1D6] p-6 shadow-2xl">
          <div className="mb-5 flex items-center justify-between"><h2 className="font-display text-xl font-semibold">{editingId?'Edit task':'Create a task'}</h2><button type="button" onClick={()=>setShowForm(false)} aria-label="Close" className="rounded-lg p-2 text-[#766C63] hover:bg-black/5"><X size={18}/></button></div>
          <label className="mb-2 block text-sm text-[#766C63]" htmlFor="task-title">Task name</label><input id="task-title" autoFocus required value={form.title} onChange={e=>setForm(v=>({...v,title:e.target.value}))} placeholder="What do you want to get done?" className="mb-4 w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm outline-none focus:border-[#F4511E]"/>
          <label className="mb-2 block text-sm text-[#766C63]" htmlFor="task-description">Description (optional)</label><textarea id="task-description" rows="2" value={form.description} onChange={e=>setForm(v=>({...v,description:e.target.value}))} placeholder="Add a few details..." className="mb-4 w-full resize-y rounded-xl border border-black/10 bg-[#F5F0E8] px-4 py-3 text-sm outline-none focus:border-[#F4511E]"/>
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2"><div><label className="mb-2 block text-sm text-[#766C63]" htmlFor="task-date">Date</label><input id="task-date" type="date" required value={form.date} onChange={e=>setForm(v=>({...v,date:e.target.value}))} className="w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-3 py-3 text-sm"/></div><div><label className="mb-2 block text-sm text-[#766C63]" htmlFor="task-category">Category</label><select id="task-category" value={form.category} onChange={e=>setForm(v=>({...v,category:e.target.value}))} className="w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-3 py-3 text-sm">{categories.map(c=><option key={c}>{c}</option>)}</select></div></div>
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2"><div><label className="mb-2 block text-sm text-[#766C63]" htmlFor="task-start">Start time</label><input id="task-start" type="time" required value={form.start} onChange={e=>setForm(v=>({...v,start:e.target.value}))} className="w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-3 py-3 text-sm"/></div><div><label className="mb-2 block text-sm text-[#766C63]" htmlFor="task-end">End time</label><input id="task-end" type="time" required value={form.end} onChange={e=>setForm(v=>({...v,end:e.target.value}))} className="w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-3 py-3 text-sm"/></div></div>
          <div className="mb-5"><label className="mb-2 block text-sm text-[#766C63]" htmlFor="task-priority">Priority</label><select id="task-priority" value={form.priority} onChange={e=>setForm(v=>({...v,priority:e.target.value}))} className="w-full rounded-xl border border-black/10 bg-[#F5F0E8] px-3 py-3 text-sm">{priorities.map(p=><option key={p}>{p}</option>)}</select></div>
          {form.end<=form.start && <p className="mb-4 text-xs text-red-300">End time must be later than start time.</p>}
          <label className="mb-6 flex items-center gap-3 text-sm text-[#766C63]"><input type="checkbox" checked={form.reminder} onChange={e=>setForm(v=>({...v,reminder:e.target.checked}))} className="h-4 w-4 accent-[#F4511E]"/> Notify me at the task start time (enable notifications in Settings)</label>
          <div className="flex gap-3"><button type="button" onClick={()=>setShowForm(false)} className="flex-1 rounded-full border border-black/15 px-4 py-3 text-sm">Cancel</button><button type="submit" disabled={!form.title.trim()||form.end<=form.start} className="flex-1 rounded-full bg-[#F4511E] px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">{editingId?'Save changes':'Save task'}</button></div>
        </form>
      </div>}
    </div>
  )
}

function TaskList({tasks,onToggle,onEdit,onDelete,trackedSeconds={},empty}) {
  if (!tasks.length) return <div className="rounded-xl border border-dashed border-black/15 px-5 py-12 text-center"><ListTodo className="mx-auto mb-3 text-[#766C63]" size={28}/><p className="font-medium">Your schedule is clear.</p><p className="mt-1 text-sm text-[#766C63]">{empty}</p></div>
  return <div className="space-y-2">{tasks.map(task=><div key={task.id} className="flex items-center gap-3 rounded-xl border border-black/5 bg-white/75 p-3 sm:p-4">
    <button aria-label={task.done?'Mark incomplete':'Mark complete'} onClick={()=>onToggle(task.id)} className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border ${task.done?'border-[#F4511E] bg-[#F4511E] text-white':'border-white/25 text-transparent hover:border-[#F4511E]'}`}>{task.done&&<Check size={14}/>}</button>
    <div className="min-w-0 flex-1"><p className={`truncate text-sm font-medium ${task.done?'text-[#766C63] line-through':''}`}>{task.title}</p>{task.description&&<p className="mt-1 truncate text-xs text-[#766C63]">{task.description}</p>}<p className="mt-1 text-xs text-[#766C63]">{task.date===todayISO()?'Today':formatDate(task.date)} · {task.category} · {task.priority} priority</p>{trackedSeconds[task.id]>0&&<p className="mt-1 text-[11px] font-semibold text-[#F4511E]">Actual focus: {Math.floor(trackedSeconds[task.id]/3600)}h {Math.floor((trackedSeconds[task.id]%3600)/60)}m</p>}</div>
    <span className="hidden whitespace-nowrap text-xs tabular-nums text-[#766C63] sm:block">{formatTime(task.start)}–{formatTime(task.end)}</span>
    <button aria-label="Edit task" onClick={()=>onEdit(task)} className="rounded-lg p-2 text-[#766C63] hover:bg-[#F4511E]/10 hover:text-[#F4511E]"><Pencil size={15}/></button>
    <button aria-label="Delete task" onClick={()=>onDelete(task.id)} className="rounded-lg p-2 text-[#766C63] hover:bg-red-400/10 hover:text-red-300"><Trash2 size={15}/></button>
  </div>)}</div>
}

function Stat({label,value,icon:Icon}) {
  return <div className="rounded-2xl border border-black/10 bg-white/80 p-5"><div className="mb-4 flex items-center justify-between"><span className="text-sm text-[#766C63]">{label}</span><Icon size={19} className="text-[#F4511E]"/></div><p className="font-display text-3xl font-bold">{value}</p></div>
}
