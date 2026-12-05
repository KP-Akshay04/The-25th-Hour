import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft, Bell, CalendarDays, Check, CheckCircle2, Clock3, LayoutDashboard,
  ListTodo, Plus, Sparkles, Target, Trash2, GraduationCap, ChartNoAxesCombined,
  Settings, X
} from 'lucide-react'

const STORAGE_KEY = 'the-25th-hour.tasks.v1'
const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'tasks', label: 'My Tasks', icon: ListTodo },
  { id: 'extra', label: '25th Hour', icon: Clock3 },
  { id: 'aria', label: 'ARIA Assistant', icon: Sparkles },
  { id: 'learning', label: 'Learning Roadmap', icon: GraduationCap },
  { id: 'dreams', label: 'My Dreams', icon: Target },
  { id: 'progress', label: 'Progress', icon: ChartNoAxesCombined },
  { id: 'settings', label: 'Settings', icon: Settings }
]
const categories = ['Work', 'Education', 'Personal', 'Health', 'Learning', 'Dreams']

function readTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function dateLabel() {
  return new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())
}

export default function Dashboard() {
  const [active, setActive] = useState('overview')
  const [tasks, setTasks] = useState(readTasks)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Personal')
  const [priority, setPriority] = useState('Medium')
  const [time, setTime] = useState('18:00')
  const [showForm, setShowForm] = useState(false)
  const [extraEnabled, setExtraEnabled] = useState(false)
  const [extraGoal, setExtraGoal] = useState('Pursue a personal dream')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const completed = tasks.filter(task => task.done).length
  const pending = tasks.length - completed
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0
  const sortedTasks = useMemo(() => [...tasks].sort((a, b) => a.time.localeCompare(b.time)), [tasks])

  function addTask(event) {
    event.preventDefault()
    if (!title.trim()) return
    setTasks(current => [...current, {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      title: title.trim(), category, priority, time, done: false
    }])
    setTitle('')
    setShowForm(false)
  }

  function toggleTask(id) {
    setTasks(current => current.map(task => task.id === id ? { ...task, done: !task.done } : task))
  }

  function deleteTask(id) {
    setTasks(current => current.filter(task => task.id !== id))
  }

  const currentNav = navItems.find(item => item.id === active)

  return (
    <div className="min-h-screen bg-[#080E1B] text-[#F5F7FF]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-white/10 bg-[#0B1425] p-5 lg:flex">
        <a href="/" className="mb-10 font-display text-lg font-bold tracking-[.14em]">THE 25<span className="text-[#C7A66B]">TH</span> HOUR</a>
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[.2em] text-[#8995AA]">Workspace</p>
        <nav className="flex-1 space-y-1">
          {navItems.map(item => {
            const Icon = item.icon
            return <button key={item.id} onClick={() => setActive(item.id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${active === item.id ? 'bg-[#438BFF]/15 text-[#70A8FF]' : 'text-[#8995AA] hover:bg-white/5 hover:text-white'}`}>
              <Icon size={18}/>{item.label}
            </button>
          })}
        </nav>
        <a href="/" className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm text-[#8995AA] hover:bg-white/5 hover:text-white"><ArrowLeft size={17}/> Back to website</a>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/10 bg-[#080E1B]/90 px-5 backdrop-blur-xl sm:px-8">
          <a href="/" className="font-display text-sm font-bold tracking-widest lg:hidden">THE 25<span className="text-[#C7A66B]">TH</span> HOUR</a>
          <div className="hidden text-sm text-[#8995AA] lg:block">Your personal workspace</div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="rounded-full border border-white/10 p-2 text-[#8995AA]"><Bell size={17}/></button>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#438BFF]/20 text-sm font-semibold text-[#70A8FF]">A</div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl p-5 pb-24 sm:p-8">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 text-sm text-[#8995AA]">{dateLabel()}</p>
              <h1 className="font-display text-3xl font-bold sm:text-4xl">{active === 'overview' ? 'Make today count.' : currentNav?.label}</h1>
              <p className="mt-2 text-sm text-[#8995AA]">{active === 'overview' ? 'A little progress every day adds up to extraordinary things.' : 'Your personal space to make meaningful progress.'}</p>
            </div>
            {(active === 'overview' || active === 'tasks') && <button onClick={() => setShowForm(true)} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#438BFF] px-4 py-3 text-sm font-semibold text-[#080E1B] transition hover:bg-[#70A8FF]"><Plus size={17}/> <span className="hidden sm:inline">Add task</span></button>}
          </div>

          {(active === 'overview' || active === 'tasks') && <>
            {active === 'overview' && <div className="mb-8 grid gap-4 sm:grid-cols-3">
              <Stat label="Total tasks" value={tasks.length} icon={ListTodo}/>
              <Stat label="Completed" value={completed} icon={CheckCircle2}/>
              <Stat label="Still to do" value={pending} icon={Clock3}/>
            </div>}
            {active === 'overview' && <section className="mb-8 rounded-2xl border border-white/10 bg-[#111B2E]/70 p-5 sm:p-6">
              <div className="mb-3 flex items-center justify-between"><div><h2 className="font-display text-lg font-semibold">Today's progress</h2><p className="mt-1 text-sm text-[#8995AA]">{completed} of {tasks.length} tasks completed</p></div><span className="font-display text-2xl font-bold text-[#C7A66B]">{progress}%</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#438BFF] transition-all" style={{width: progress + '%'}}/></div>
            </section>}
            <section className="rounded-2xl border border-white/10 bg-[#111B2E]/50 p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between"><div><h2 className="font-display text-xl font-semibold">{active === 'overview' ? "Today's schedule" : 'All tasks'}</h2><p className="mt-1 text-sm text-[#8995AA]">Your tasks stay saved in this browser.</p></div><CalendarDays className="text-[#C7A66B]" size={21}/></div>
              {sortedTasks.length === 0 ? <div className="rounded-xl border border-dashed border-white/15 px-5 py-12 text-center"><ListTodo className="mx-auto mb-3 text-[#8995AA]" size={28}/><p className="font-medium">Your day is a blank canvas.</p><p className="mt-1 text-sm text-[#8995AA]">Add your first task and start making progress.</p><button onClick={() => setShowForm(true)} className="mt-5 rounded-full border border-[#438BFF]/50 px-4 py-2 text-sm text-[#70A8FF] hover:bg-[#438BFF]/10">Create a task</button></div> :
                <div className="space-y-2">{sortedTasks.map(task => <div key={task.id} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[.025] p-3 sm:p-4">
                  <button aria-label={task.done ? 'Mark incomplete' : 'Mark complete'} onClick={() => toggleTask(task.id)} className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border ${task.done ? 'border-[#438BFF] bg-[#438BFF] text-[#080E1B]' : 'border-white/25 text-transparent hover:border-[#438BFF]'}`}>{task.done && <Check size={14}/>}</button>
                  <div className="min-w-0 flex-1"><p className={`truncate text-sm font-medium ${task.done ? 'text-[#8995AA] line-through' : ''}`}>{task.title}</p><p className="mt-1 text-xs text-[#8995AA]">{task.category} · {task.priority} priority</p></div>
                  <span className="text-xs tabular-nums text-[#8995AA]">{task.time}</span>
                  <button aria-label="Delete task" onClick={() => deleteTask(task.id)} className="rounded-lg p-2 text-[#8995AA] hover:bg-red-400/10 hover:text-red-300"><Trash2 size={16}/></button>
                </div>)}</div>}
            </section>
          </>}

          {active === 'extra' && <section className="max-w-2xl rounded-2xl border border-white/10 bg-[#111B2E]/60 p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-3"><Clock3 className="text-[#C7A66B]" size={25}/><h2 className="font-display text-xl font-semibold">Your optional 25th Hour</h2></div>
            <p className="mb-6 text-sm leading-relaxed text-[#8995AA]">Set aside a symbolic 60-minute focus block for something meaningful. This is a planning concept, not an actual extra hour added to the day.</p>
            <label className="flex items-center justify-between rounded-xl border border-white/10 p-4"><span className="text-sm font-medium">Enable my 25th Hour plan</span><input type="checkbox" checked={extraEnabled} onChange={e => setExtraEnabled(e.target.checked)} className="h-5 w-5 accent-[#438BFF]"/></label>
            {extraEnabled && <div className="mt-5"><label className="mb-2 block text-sm text-[#8995AA]" htmlFor="extra-goal">What will you focus on?</label><input id="extra-goal" value={extraGoal} onChange={e => setExtraGoal(e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#080E1B] px-4 py-3 text-sm outline-none focus:border-[#438BFF]"/><p className="mt-3 text-sm text-[#C7A66B]">60 minutes reserved for: {extraGoal || 'Your chosen goal'}</p></div>}
          </section>}

          {['aria','learning','dreams','progress','settings'].includes(active) && <section className="max-w-2xl rounded-2xl border border-white/10 bg-[#111B2E]/60 p-7 sm:p-10"><Sparkles className="mb-4 text-[#C7A66B]" size={30}/><h2 className="font-display text-2xl font-semibold">{currentNav?.label} is coming next.</h2><p className="mt-3 text-sm leading-relaxed text-[#8995AA]">This workspace section is part of the product plan. We're building the core planner first, then we'll connect ARIA, learning roadmaps and dream progress.</p></section>}
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-white/10 bg-[#0B1425]/95 px-1 py-2 backdrop-blur-xl lg:hidden">
        {navItems.slice(0, 5).map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => setActive(item.id)} aria-label={item.label} className={`flex min-w-0 flex-col items-center gap-1 px-2 py-1 text-[10px] ${active === item.id ? 'text-[#70A8FF]' : 'text-[#8995AA]'}`}><Icon size={19}/><span className="max-w-16 truncate">{item.label}</span></button> })}
      </nav>

      {showForm && <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" onMouseDown={e => { if (e.target === e.currentTarget) setShowForm(false) }}>
        <form onSubmit={addTask} className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111B2E] p-6 shadow-2xl">
          <div className="mb-5 flex items-center justify-between"><h2 className="font-display text-xl font-semibold">Create a task</h2><button type="button" onClick={() => setShowForm(false)} aria-label="Close" className="rounded-lg p-2 text-[#8995AA] hover:bg-white/5"><X size={18}/></button></div>
          <label className="mb-2 block text-sm text-[#8995AA]" htmlFor="task-title">Task name</label><input id="task-title" autoFocus required value={title} onChange={e => setTitle(e.target.value)} placeholder="What do you want to get done?" className="mb-4 w-full rounded-xl border border-white/10 bg-[#080E1B] px-4 py-3 text-sm outline-none focus:border-[#438BFF]"/>
          <div className="mb-4 grid grid-cols-2 gap-3"><div><label className="mb-2 block text-sm text-[#8995AA]" htmlFor="task-category">Category</label><select id="task-category" value={category} onChange={e => setCategory(e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#080E1B] px-3 py-3 text-sm">{categories.map(c => <option key={c}>{c}</option>)}</select></div><div><label className="mb-2 block text-sm text-[#8995AA]" htmlFor="task-priority">Priority</label><select id="task-priority" value={priority} onChange={e => setPriority(e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#080E1B] px-3 py-3 text-sm">{['Low','Medium','High'].map(p => <option key={p}>{p}</option>)}</select></div></div>
          <label className="mb-2 block text-sm text-[#8995AA]" htmlFor="task-time">Start time</label><input id="task-time" type="time" value={time} onChange={e => setTime(e.target.value)} className="mb-6 w-full rounded-xl border border-white/10 bg-[#080E1B] px-4 py-3 text-sm"/>
          <div className="flex gap-3"><button type="button" onClick={() => setShowForm(false)} className="flex-1 rounded-full border border-white/15 px-4 py-3 text-sm">Cancel</button><button type="submit" className="flex-1 rounded-full bg-[#438BFF] px-4 py-3 text-sm font-semibold text-[#080E1B]">Save task</button></div>
        </form>
      </div>}
    </div>
  )
}

function Stat({ label, value, icon: Icon }) {
  return <div className="rounded-2xl border border-white/10 bg-[#111B2E]/60 p-5"><div className="mb-4 flex items-center justify-between"><span className="text-sm text-[#8995AA]">{label}</span><Icon size={19} className="text-[#C7A66B]"/></div><p className="font-display text-3xl font-bold">{value}</p></div>
}
