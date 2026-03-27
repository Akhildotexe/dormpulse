import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { halls, ME, getRoomTotal, getHallAvg, RATE_PER_KWH, CO2_PER_KWH, MILES_PER_LB_CO2, WEEKLY_BUDGET, weeklyTrends, days } from '../data/mockData';

const hall = halls.find(h => h.id === ME.hallId);
const room = hall.rooms.find(r => r.id === ME.roomId);
const student = room.students[ME.studentIndex];
const totalKwh = parseFloat(getRoomTotal(room).toFixed(2));
const costEst = (totalKwh * RATE_PER_KWH).toFixed(2);
const co2 = (totalKwh * CO2_PER_KWH).toFixed(1);
const miles = (totalKwh * CO2_PER_KWH * MILES_PER_LB_CO2).toFixed(0);
const usedPct = Math.min(100, Math.round((totalKwh / WEEKLY_BUDGET) * 100));
const monthlyEst = (totalKwh * 4 * RATE_PER_KWH).toFixed(2);
const trendData = days.map((d, i) => ({ day: d, kWh: weeklyTrends[ME.hallId][i] }));
const appliances = Object.entries(room.appliances).map(([name, kwh]) => ({ name, kwh, pct: Math.round((kwh / totalKwh) * 100) })).sort((a,b) => b.kwh - a.kwh);
const appColors = ['#2D6A4F','#52B788','#1D4E89','#7B2D8B','#9A3412','#A1A1AA'];
const DAYS = ['M','T','W','T','F','S','S'];

const rewards = [
  { label: '$5 Dining Dollars', sub: 'Any campus dining hall', pts: 200, col: '#2D6A4F', bg: '#D8F3DC' },
  { label: 'Floor Pizza Party', sub: 'Top hall wins Friday', pts: null, tag: 'Hall goal', col: '#9A3412', bg: '#FFEDD5' },
  { label: '$10 College Credit', sub: 'Applied to your account', pts: 500, col: '#1D4E89', bg: '#D6E4F0' },
];

export default function Dashboard() {
  return (
    <div className="fade">
      <div className="page-header" style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
        <div>
          <h1 className="page-title">Good morning, {student.name.split(' ')[0]}</h1>
          <p className="page-sub">{hall.name} · Room {room.number} · Week of March 24, 2026</p>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:6,fontSize:12,color:'var(--text-3)'}}>
          <span style={{width:7,height:7,borderRadius:'50%',background:'#22C55E',display:'inline-block'}} className="blink"></span>
          Smart plug live
        </div>
      </div>

      <div className="metric-grid fade fade-1">
        {[
          { label:'This week', value: totalKwh, unit:'kWh', sub: usedPct < 80 ? `${(WEEKLY_BUDGET-totalKwh).toFixed(1)} kWh under budget` : 'Near your budget', cls: usedPct < 80 ? 'good' : 'warn' },
          { label:'Est. monthly cost', value: `$${monthlyEst}`, unit:'', sub: 'If you paid your own bill', cls:'' },
          { label:'Carbon footprint', value: co2, unit:'lbs CO₂', sub: `= driving ${miles} miles this week`, cls:'' },
          { label:'Reward points', value: ME.points, unit:'pts', sub: `${500 - ME.points} pts to $10 credit`, cls:'', color:'var(--blue)' },
        ].map((m,i) => (
          <div className="metric-card" key={i}>
            <div className="metric-label">{m.label}</div>
            <div className="metric-value" style={m.color?{color:m.color}:{}}>{m.value} <span className="metric-unit">{m.unit}</span></div>
            <div className={`metric-sub ${m.cls}`}>{m.sub}</div>
          </div>
        ))}
      </div>

      <div className="two-col fade fade-2" style={{marginBottom:'1rem'}}>
        <div className="card">
          <div className="card-title">Weekly usage vs budget</div>
          <div style={{display:'flex',justifyContent:'space-between',fontSize:12,color:'var(--text-2)',marginBottom:5}}>
            <span>{totalKwh} kWh used</span><span>Budget: {WEEKLY_BUDGET} kWh</span>
          </div>
          <div className="prog-wrap" style={{height:10,marginBottom:8}}>
            <div className="prog-fill" style={{width:`${usedPct}%`,background:usedPct>90?'#DC2626':usedPct>70?'#D97706':'#2D6A4F'}}/>
          </div>
          <div style={{fontSize:12,color:'var(--green)',marginBottom:'1.25rem'}}>{(WEEKLY_BUDGET-totalKwh).toFixed(1)} kWh remaining — you're on track</div>

          <div className="card-title">Daily usage this week (kWh)</div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={trendData} margin={{top:4,right:0,left:-28,bottom:0}}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2D6A4F" stopOpacity={0.18}/>
                  <stop offset="95%" stopColor="#2D6A4F" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{fontSize:11,fill:'var(--text-3)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:'var(--text-3)'}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{fontSize:12,borderRadius:8,border:'1px solid var(--border)'}}/>
              <Area type="monotone" dataKey="kWh" stroke="#2D6A4F" strokeWidth={2} fill="url(#g1)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-title">Appliance breakdown</div>
          {appliances.map((a,i) => (
            <div key={a.name} style={{marginBottom:11}}>
              <div style={{display:'flex',justifyContent:'space-between',fontSize:13,marginBottom:3}}>
                <span style={{textTransform:'capitalize'}}>{a.name}</span>
                <span style={{color:'var(--text-2)',fontFamily:'var(--mono)',fontSize:12}}>{a.kwh} kWh · {a.pct}%</span>
              </div>
              <div className="prog-wrap">
                <div className="prog-fill" style={{width:`${a.pct}%`,background:appColors[i]||'#A1A1AA'}}/>
              </div>
            </div>
          ))}
          <div style={{marginTop:'1.25rem'}}>
            <div className="card-title">Current streak</div>
            <div style={{fontSize:22,fontWeight:700,letterSpacing:-0.5}}>{ME.streak} <span style={{fontSize:13,fontWeight:400,color:'var(--amber)'}}>days under budget</span></div>
            <div className="streak-row">
              {DAYS.map((d,i) => <div key={i} className={`streak-dot ${i < ME.streak ? 's-on' : 's-off'}`}>{d}</div>)}
            </div>
            <div style={{fontSize:12,color:'var(--text-3)',marginTop:8}}>2 more days unlocks a pizza party entry</div>
          </div>
        </div>
      </div>

      <div className="card fade fade-3">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}>
          <div className="card-title" style={{margin:0}}>Room 101 — this week</div>
          <span className="badge badge-green">Both on track</span>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
          {room.students.map((s,i) => {
            const splits = room.studentSplit || [0.5, 0.5];
            const sKwh = (totalKwh * splits[i]).toFixed(1);
            return (
              <div key={i} style={{display:'flex',alignItems:'center',gap:10,padding:'12px',borderRadius:10,background:'var(--bg)',border:'1px solid var(--border)'}}>
                <div className="avatar" style={{width:38,height:38,borderRadius:10,background:hall.bg,color:hall.textColor,flexShrink:0}}>{s.avatar}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:600}}>{s.name} {i===ME.studentIndex&&<span style={{fontSize:11,color:'var(--green)'}}>· you</span>}</div>
                  <div style={{fontSize:12,color:'var(--text-3)',marginTop:2}}>{sKwh} kWh · ${(sKwh*RATE_PER_KWH).toFixed(2)}/mo est.</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:700,color:'var(--text)'}}>{Math.round(splits[i]*100)}%</div>
                  <div style={{fontSize:10,color:'var(--text-3)'}}>of room</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10,marginTop:12}}>
          {rewards.map((r,i) => (
            <div key={i} style={{padding:'12px',borderRadius:10,background:r.bg,border:`1px solid ${r.col}22`,textAlign:'center'}}>
              <div style={{fontSize:13,fontWeight:600,color:r.col}}>{r.label}</div>
              <div style={{fontSize:11,color:'var(--text-3)',marginTop:3}}>{r.sub}</div>
              <div style={{marginTop:6}}>
                <span className={`badge ${ME.points>=(r.pts||9999)?'badge-green':'badge-gray'}`} style={{fontSize:10}}>
                  {r.tag || `${r.pts} pts`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
