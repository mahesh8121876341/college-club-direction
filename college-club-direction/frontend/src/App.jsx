import { useEffect, useState } from 'react'

const API = 'http://localhost:8080/api'

export default function App() {
  const [clubs, setClubs] = useState([])
  const [events, setEvents] = useState([])
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')
  const [clubForm, setClubForm] = useState({ name: '', category: 'Technical', description: '', coordinator: '', meetingDay: '' })
  const [eventForm, setEventForm] = useState({ title: '', clubName: '', eventDate: '', venue: '', description: '' })

  async function loadData() {
    try {
      const [clubRes, eventRes] = await Promise.all([fetch(`${API}/clubs`), fetch(`${API}/events`)])
      if (!clubRes.ok || !eventRes.ok) throw new Error('Could not load data')
      setClubs(await clubRes.json())
      setEvents(await eventRes.json())
    } catch {
      setMessage('Cannot connect to backend. Start Spring Boot and check MySQL settings.')
    }
  }

  useEffect(() => { loadData() }, [])

  async function searchClubs(value) {
    setSearch(value)
    try {
      const res = await fetch(`${API}/clubs${value ? `?search=${encodeURIComponent(value)}` : ''}`)
      if (res.ok) setClubs(await res.json())
    } catch { setMessage('Backend connection failed.') }
  }

  async function createClub(e) {
    e.preventDefault()
    const res = await fetch(`${API}/clubs`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(clubForm) })
    if (res.ok) {
      setClubForm({ name: '', category: 'Technical', description: '', coordinator: '', meetingDay: '' })
      setMessage('Club added successfully.')
      loadData()
    } else setMessage('Could not add club. Check the required club name.')
  }

  async function joinClub(id) {
    const res = await fetch(`${API}/clubs/${id}/join`, { method: 'POST' })
    if (res.ok) { setMessage('You joined the club!'); loadData() }
    else setMessage('Unable to join this club.')
  }

  async function createEvent(e) {
    e.preventDefault()
    const res = await fetch(`${API}/events`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(eventForm) })
    if (res.ok) {
      setEventForm({ title: '', clubName: '', eventDate: '', venue: '', description: '' })
      setMessage('Event added successfully.')
      loadData()
    } else setMessage('Could not add event. Check the event title.')
  }

  async function deleteClub(id) {
    if (!window.confirm('Delete this club?')) return
    const res = await fetch(`${API}/clubs/${id}`, { method: 'DELETE' })
    if (res.ok) { setMessage('Club deleted.'); loadData() }
  }

  return <div className="page">
    <header className="hero">
      <nav><div className="brand">CCD<span>.</span></div><div className="navlinks"><a href="#clubs">Explore clubs</a><a href="#events">Events</a><a href="#manage">Manage</a></div></nav>
      <div className="hero-content"><p className="eyebrow">DISCOVER · CONNECT · GROW</p><h1>Find your people.<br/><em>Follow your passion.</em></h1><p className="intro">Discover college clubs, meet like-minded students and make your campus experience count.</p><a className="primary" href="#clubs">Explore clubs ↓</a></div>
      <div className="hero-note">YOUR CAMPUS. YOUR COMMUNITY.</div>
    </header>

    <main>
      {message && <div className="notice" role="status">{message}<button onClick={() => setMessage('')}>×</button></div>}
      <section id="clubs" className="section">
        <div className="section-heading"><div><p className="eyebrow">FIND YOUR COMMUNITY</p><h2>Explore clubs</h2></div><input className="search" value={search} onChange={e => searchClubs(e.target.value)} placeholder="Search clubs or categories..." /></div>
        <div className="cards">{clubs.map(club => <article className="club-card" key={club.id}><div className="card-top"><span className="tag">{club.category || 'Campus club'}</span><span className="members">{club.membersCount} members</span></div><h3>{club.name}</h3><p>{club.description}</p><div className="meta"><span>Coordinator: {club.coordinator || 'To be announced'}</span><span>Meets: {club.meetingDay || 'To be announced'}</span></div><div className="card-actions"><button className="primary small" onClick={() => joinClub(club.id)}>Join club</button><button className="text-button" onClick={() => deleteClub(club.id)}>Delete</button></div></article>)}
          {clubs.length === 0 && <p className="empty">No clubs found. Add a club below to get started.</p>}</div>
      </section>

      <section id="events" className="section events-section">
        <p className="eyebrow">WHAT'S HAPPENING</p><h2>Upcoming events</h2>
        <div className="event-list">{events.map(event => <article className="event-row" key={event.id}><div className="event-date">{event.eventDate || 'TBA'}</div><div className="event-info"><h3>{event.title}</h3><p>{event.clubName} · {event.venue}</p><p>{event.description}</p></div><button className="text-button" onClick={async () => { const r = await fetch(`${API}/events/${event.id}`, { method: 'DELETE' }); if (r.ok) loadData() }}>Remove</button></article>)}{events.length === 0 && <p className="empty">No events published yet.</p>}</div>
      </section>

      <section id="manage" className="section manage-section">
        <p className="eyebrow">CAMPUS COMMUNITY</p><h2>Manage clubs & events</h2>
        <div className="forms-grid">
          <form className="form-card" onSubmit={createClub}><h3>Add a club</h3>
            <label>Club name<input required value={clubForm.name} onChange={e => setClubForm({...clubForm, name:e.target.value})} placeholder="e.g. Coding Club"/></label>
            <label>Category<select value={clubForm.category} onChange={e => setClubForm({...clubForm, category:e.target.value})}><option>Technical</option><option>Cultural</option><option>Sports</option><option>Literary</option><option>Social Service</option><option>Arts</option></select></label>
            <label>Description<textarea value={clubForm.description} onChange={e => setClubForm({...clubForm, description:e.target.value})} placeholder="What does this club do?"/></label>
            <label>Coordinator<input value={clubForm.coordinator} onChange={e => setClubForm({...clubForm, coordinator:e.target.value})} placeholder="Coordinator name"/></label>
            <label>Meeting day<input value={clubForm.meetingDay} onChange={e => setClubForm({...clubForm, meetingDay:e.target.value})} placeholder="e.g. Friday"/></label>
            <button className="primary" type="submit">Add club</button>
          </form>
          <form className="form-card" onSubmit={createEvent}><h3>Publish an event</h3>
            <label>Event title<input required value={eventForm.title} onChange={e => setEventForm({...eventForm, title:e.target.value})} placeholder="e.g. Annual coding contest"/></label>
            <label>Club name<input value={eventForm.clubName} onChange={e => setEventForm({...eventForm, clubName:e.target.value})} placeholder="Organizing club"/></label>
            <label>Event date<input type="date" value={eventForm.eventDate} onChange={e => setEventForm({...eventForm, eventDate:e.target.value})}/></label>
            <label>Venue<input value={eventForm.venue} onChange={e => setEventForm({...eventForm, venue:e.target.value})} placeholder="e.g. Seminar Hall"/></label>
            <label>Description<textarea value={eventForm.description} onChange={e => setEventForm({...eventForm, description:e.target.value})} placeholder="Event details"/></label>
            <button className="primary" type="submit">Publish event</button>
          </form>
        </div>
      </section>
    </main>
    <footer><strong>COLLEGE CLUB DIRECTION</strong><span>Discover your interests. Build your community.</span></footer>
  </div>
}
