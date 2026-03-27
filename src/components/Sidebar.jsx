import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Trophy, BookOpen, Bot, Shield, Zap, Sun, Moon, Star } from 'lucide-react';
import { halls, ME, getRoomTotal, RATE_PER_KWH } from '../data/mockData';

function useDarkMode() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('dp-dark');
    return saved ? saved === 'true' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('dp-dark', dark);
  }, [dark]);

  return [dark, setDark];
}

export default function Sidebar() {
  const hall = halls.find(h => h.id === ME.hallId);
  const room = hall.rooms.find(r => r.id === ME.roomId);
  const student = room.students[ME.studentIndex];
  const kwh = getRoomTotal(room).toFixed(1);
  const [dark, setDark] = useDarkMode();

  const link = (to, Icon, label) => (
    <NavLink to={to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
      <Icon size={15} />{label}
    </NavLink>
  );

  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-mark"><Zap size={17} color="white" fill="white" /></div>
        <span className="logo-name">Dorm<span>Pulse</span></span>
        <button
          onClick={() => setDark(d => !d)}
          style={{
            marginLeft:'auto', background:'none', border:'none', cursor:'pointer',
            padding:6, borderRadius:8, color:'var(--text-3)', display:'flex',
            alignItems:'center', flexShrink:0,
          }}
          title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>

      <span className="nav-label">Student</span>
      {link('/dashboard', LayoutDashboard, 'My Dashboard')}
      {link('/leaderboard', Trophy, 'Hall Leaderboard')}
      {link('/learn', BookOpen, 'Learn')}
      {link('/ai', Bot, 'AI Coach')}
      {link('/rewards', Star, 'Rewards')}

      <span className="nav-label">Admin</span>
      {link('/admin', Shield, 'Admin Panel')}

      <div className="sb-profile">
        <div style={{display:'flex',alignItems:'center',gap:9,marginBottom:10}}>
          <div className="avatar" style={{width:34,height:34,borderRadius:9,background:hall.bg,color:hall.textColor}}>
            {student.avatar}
          </div>
          <div>
            <div style={{fontSize:13,fontWeight:600}}>{student.name}</div>
            <div style={{fontSize:11,color:'var(--text-3)'}}>{hall.name} · Rm {room.number}</div>
          </div>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',fontSize:12,color:'var(--text-3)'}}>
          <span>This week</span>
          <span style={{fontFamily:'var(--mono)',fontWeight:500,color:'var(--text)'}}>{kwh} kWh · ${(kwh * RATE_PER_KWH).toFixed(2)}</span>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',fontSize:12,color:'var(--text-3)',marginTop:4}}>
          <span>Points</span>
          <span style={{fontWeight:600,color:'var(--green)'}}>{ME.points} pts</span>
        </div>
      </div>
    </aside>
  );
}
