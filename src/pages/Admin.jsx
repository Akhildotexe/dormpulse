import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AlertTriangle, TrendingDown, Users, Zap, Award, Wifi } from 'lucide-react';
import { halls, getHallAvg, getHallTotal, RATE_PER_KWH, CO2_PER_KWH, semesterData } from '../data/mockData';

const allHalls = halls.map(h => ({
  ...h,
  avg: parseFloat(getHallAvg(h).toFixed(1)),
  total: parseFloat(getHallTotal(h).toFixed(1)),
  cost: parseFloat((getHallTotal(h) * RATE_PER_KWH).toFixed(2)),
  co2: parseFloat((getHallTotal(h) * CO2_PER_KWH).toFixed(1)),
})).sort((a,b)=>a.avg-b.avg);

const campusKwh   = allHalls.reduce((s,h)=>s+h.total,0);
const campusCO2   = allHalls.reduce((s,h)=>s+h.co2,0).toFixed(0);
const campusCost  = allHalls.reduce((s,h)=>s+h.cost,0).toFixed(2);
const campusRooms = halls.reduce((s,h)=>s+h.rooms.length,0);

// Projected annual savings (extrapolate from semester trend)
const baselineWeekly = campusKwh * 1.22;
const savedWeekly = (baselineWeekly - campusKwh).toFixed(0);
const annualKwhSaved = (savedWeekly * 52).toFixed(0);
const annualCostSaved = (savedWeekly * 52 * RATE_PER_KWH).toFixed(0);
const annualCO2Saved = (savedWeekly * 52 * CO2_PER_KWH).toFixed(0);

const statusOf = (avg) =>
  avg < 17 ? {label:'Excellent',badge:'badge-green'} :
  avg < 21 ? {label:'Good',badge:'badge-blue'} :
  avg < 25 ? {label:'Average',badge:'badge-amber'} :
             {label:'High use',badge:'badge-red'};

// Engagement mock data
const engagement = {
  activeStudents: 34,
  totalStudents: campusRooms * 2,
  avgStreak: 4.2,
  pointsRedeemed: 8400,
  smartPlugCoverage: 82,
  weeklyLogins: 78,
};

// Alerts
const alerts = [
  { hall: 'Lynch Hall', msg: 'Avg kWh 42% above campus mean — possible appliance left running in common area', severity: 'critical' },
  { hall: 'Wallis Hall', msg: 'Usage trending up 2nd consecutive week (+8% vs last week)', severity: 'warning' },
  { hall: 'Smart plug offline', msg: 'Sanford Rm 103 plug has not reported in 6 hours — data may be incomplete', severity: 'info' },
];

// Top performing rooms across all halls
const topRooms = halls.flatMap(h =>
  h.rooms.map(r => ({
    hall: h.name.split(' ')[0],
    room: r.number,
    students: r.students.map(s => s.name.split(' ')[0]).join(' & '),
    kwh: Object.values(r.appliances).reduce((a,b)=>a+b,0).toFixed(1),
    color: h.color,
    bg: h.bg,
    textColor: h.textColor,
  }))
).sort((a,b) => a.kwh - b.kwh).slice(0, 5);

// Pie data for hall share of total usage
const pieData = allHalls.map(h => ({ name: h.name.split(' ')[0], value: h.total, color: h.color }));

// Weekly comparison: this week vs last week
const weekComparison = [
  { hall: 'Hunt',    thisWeek: 15.6, lastWeek: 17.1 },
  { hall: 'Sanford', thisWeek: 19.4, lastWeek: 21.0 },
  { hall: 'Wallis',  thisWeek: 19.5, lastWeek: 18.1 },
  { hall: 'Lynch',   thisWeek: 27.4, lastWeek: 26.8 },
];

export default function Admin() {
  return (
    <div className="fade">
      <div className="page-header" style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
        <div>
          <h1 className="page-title">Admin Overview</h1>
          <p className="page-sub">UNC Charlotte · 4 halls · {campusRooms} rooms · {campusRooms*2} students · Spring 2026</p>
        </div>
        <span className="badge badge-green" style={{fontSize:12,padding:'6px 14px'}}>
          <span style={{width:6,height:6,borderRadius:'50%',background:'#22C55E',display:'inline-block',marginRight:6}}/>
          Live data
        </span>
      </div>

      {/* KPI row */}
      <div className="metric-grid fade fade-1">
        {[
          { label:'Campus kWh/week',    value: campusKwh.toFixed(0), unit:'kWh',   icon: Zap },
          { label:'CO₂ this week',      value: campusCO2,             unit:'lbs',   icon: TrendingDown },
          { label:'Utility cost/week',  value:`$${campusCost}`,       unit:'',      icon: Award },
          { label:'Student participation', value: `${Math.round(engagement.activeStudents/engagement.totalStudents*100)}`, unit:'%', icon: Users },
        ].map((m,i) => (
          <div className="metric-card" key={i} style={{display:'flex',flexDirection:'column',gap:4}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div className="metric-label" style={{margin:0}}>{m.label}</div>
              <m.icon size={14} color="var(--text-3)" />
            </div>
            <div className="metric-value">{m.value} <span className="metric-unit">{m.unit}</span></div>
          </div>
        ))}
      </div>

      {/* Alerts */}
      <div className="card fade fade-1" style={{marginBottom:'1.25rem'}}>
        <div style={{display:'flex',alignItems:'center',gap:7,marginBottom:'.875rem'}}>
          <AlertTriangle size={13} color="#D97706"/>
          <span className="card-title" style={{margin:0}}>Active alerts</span>
          <span className="badge badge-amber" style={{marginLeft:'auto'}}>{alerts.length} open</span>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          {alerts.map((a,i) => {
            const colors = { critical:['#FEE2E2','#DC2626'], warning:['#FFEDD5','#D97706'], info:['#EFF6FF','#3B82F6'] };
            const [bg, col] = colors[a.severity];
            return (
              <div key={i} style={{display:'flex',alignItems:'flex-start',gap:12,padding:'10px 14px',borderRadius:9,background:bg,border:`1px solid ${col}30`}}>
                <div style={{width:8,height:8,borderRadius:'50%',background:col,marginTop:4,flexShrink:0}}/>
                <div>
                  <div style={{fontSize:13,fontWeight:600,color:col}}>{a.hall}</div>
                  <div style={{fontSize:12,color:'var(--text-2)',marginTop:1}}>{a.msg}</div>
                </div>
                <span className="badge" style={{marginLeft:'auto',background:'transparent',border:`1px solid ${col}40`,color:col,flexShrink:0,fontSize:10}}>{a.severity}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main two-col */}
      <div className="two-col fade fade-2" style={{marginBottom:'1.25rem'}}>
        <div className="card">
          <div className="card-title">Hall performance table</div>
          <table className="dp-table">
            <thead>
              <tr>
                <th>Hall</th>
                <th>Avg kWh/room</th>
                <th>Total kWh</th>
                <th>Weekly cost</th>
                <th>CO₂ (lbs)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {allHalls.map((h,i) => {
                const st = statusOf(h.avg);
                return (
                  <tr key={h.id}>
                    <td>
                      <div style={{display:'flex',alignItems:'center',gap:8}}>
                        <div style={{width:10,height:10,borderRadius:'50%',background:h.color,flexShrink:0}}/>
                        <span style={{fontWeight:600}}>{h.name}</span>
                        {i===0 && <span style={{fontSize:10,background:h.bg,color:h.textColor,padding:'1px 6px',borderRadius:99,fontWeight:700}}>BEST</span>}
                      </div>
                    </td>
                    <td style={{fontFamily:'var(--mono)',fontWeight:600}}>{h.avg}</td>
                    <td style={{fontFamily:'var(--mono)'}}>{h.total}</td>
                    <td style={{fontFamily:'var(--mono)',color:'var(--green)',fontWeight:600}}>${h.cost}</td>
                    <td style={{fontFamily:'var(--mono)'}}>{h.co2}</td>
                    <td><span className={`badge ${st.badge}`}>{st.label}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div style={{marginTop:'1.25rem'}}>
            <div className="card-title">This week vs last week (avg kWh/room)</div>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={weekComparison} margin={{top:4,right:4,left:-28,bottom:0}}>
                <XAxis dataKey="hall" tick={{fontSize:11,fill:'var(--text-3)'}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fontSize:11,fill:'var(--text-3)'}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{fontSize:12,borderRadius:8,border:'1px solid var(--border)'}}/>
                <Bar dataKey="lastWeek" name="Last week" fill="var(--border-md)" radius={[3,3,0,0]}/>
                <Bar dataKey="thisWeek" name="This week" fill="#2D6A4F" radius={[3,3,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
            <div style={{display:'flex',gap:16,marginTop:6}}>
              {[{l:'Last week',c:'var(--border-md)'},{l:'This week',c:'#2D6A4F'}].map(x=>(
                <div key={x.l} style={{display:'flex',alignItems:'center',gap:5,fontSize:11,color:'var(--text-3)'}}>
                  <div style={{width:10,height:10,borderRadius:2,background:x.c}}/>{x.l}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-stack">
          <div className="card">
            <div className="card-title">Semester trend — avg kWh/room</div>
            <ResponsiveContainer width="100%" height={150}>
              <LineChart data={semesterData} margin={{top:4,right:4,left:-28,bottom:0}}>
                <XAxis dataKey="month" tick={{fontSize:11,fill:'var(--text-3)'}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fontSize:11,fill:'var(--text-3)'}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{fontSize:12,borderRadius:8,border:'1px solid var(--border)'}}/>
                {halls.map(h => <Line key={h.id} type="monotone" dataKey={h.id} stroke={h.color} strokeWidth={2} dot={false} name={h.name}/>)}
              </LineChart>
            </ResponsiveContainer>
            <div style={{display:'flex',flexWrap:'wrap',gap:10,marginTop:6}}>
              {allHalls.map(h=>(
                <div key={h.id} style={{display:'flex',alignItems:'center',gap:5,fontSize:11,color:'var(--text-3)'}}>
                  <div style={{width:10,height:10,borderRadius:2,background:h.color}}/>{h.name.split(' ')[0]}
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title">Usage share by hall</div>
            <div style={{display:'flex',alignItems:'center',gap:16}}>
              <ResponsiveContainer width={110} height={110}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={30} outerRadius={50} paddingAngle={3} dataKey="value">
                    {pieData.map((entry,i) => <Cell key={i} fill={entry.color}/>)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div style={{flex:1,display:'flex',flexDirection:'column',gap:7}}>
                {pieData.map(d => (
                  <div key={d.name} style={{display:'flex',alignItems:'center',gap:8,fontSize:12}}>
                    <div style={{width:10,height:10,borderRadius:2,background:d.color,flexShrink:0}}/>
                    <span style={{flex:1,color:'var(--text-2)'}}>{d.name}</span>
                    <span style={{fontFamily:'var(--mono)',fontWeight:600}}>{Math.round(d.value/campusKwh*100)}%</span>
                    <span style={{fontFamily:'var(--mono)',fontSize:11,color:'var(--text-3)'}}>{d.value} kWh</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">Sustainability goal progress</div>
            {[
              { label:'Campus CO₂ reduction',    cur: campusCO2, max: 400,          unit:'lbs', color:'var(--green)' },
              { label:'Rooms under weekly budget', cur: 14,       max: campusRooms,  unit:'rooms', color:'var(--blue)' },
              { label:'Smart plug coverage',      cur: engagement.smartPlugCoverage, max: 100, unit:'%', color:'#7B2D8B' },
              { label:'Student app engagement',   cur: engagement.weeklyLogins,      max: campusRooms*2, unit:'students', color:'#9A3412' },
            ].map((g,i) => (
              <div key={i} style={{marginBottom:12}}>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:3}}>
                  <span style={{color:'var(--text-2)'}}>{g.label}</span>
                  <span style={{fontFamily:'var(--mono)',fontWeight:600,color:'var(--text)'}}>{g.cur} / {g.max} {g.unit}</span>
                </div>
                <div className="prog-wrap" style={{height:7}}>
                  <div className="prog-fill" style={{width:`${Math.min(100,Math.round(g.cur/g.max*100))}%`,background:g.color}}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="two-col fade fade-3">
        <div className="card">
          <div className="card-title">Top 5 most efficient rooms this week</div>
          <table className="dp-table">
            <thead>
              <tr><th>Rank</th><th>Room</th><th>Students</th><th>kWh/week</th><th>vs avg</th></tr>
            </thead>
            <tbody>
              {topRooms.map((r,i) => {
                const avg = (campusKwh / campusRooms).toFixed(1);
                const diff = (r.kwh - avg).toFixed(1);
                return (
                  <tr key={i}>
                    <td style={{fontFamily:'var(--mono)',fontWeight:700,color:i===0?'#D97706':i===1?'#6B7280':'var(--text-3)'}}>{i+1}</td>
                    <td>
                      <div style={{display:'flex',alignItems:'center',gap:7}}>
                        <div style={{width:22,height:22,borderRadius:6,background:r.bg,color:r.textColor,display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,fontWeight:700,flexShrink:0}}>{r.hall[0]}</div>
                        {r.hall} Rm {r.room}
                      </div>
                    </td>
                    <td style={{fontSize:12,color:'var(--text-3)'}}>{r.students}</td>
                    <td style={{fontFamily:'var(--mono)',fontWeight:600,color:r.color}}>{r.kwh}</td>
                    <td><span className="badge badge-green" style={{fontSize:10}}>{diff} kWh</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-title">Projected annual impact</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:14}}>
            {[
              { label:'kWh saved vs baseline', value: parseInt(annualKwhSaved).toLocaleString(), unit:'kWh/yr', color:'var(--green)' },
              { label:'Utility cost avoided',  value: `$${parseInt(annualCostSaved).toLocaleString()}`, unit:'/yr', color:'var(--blue)' },
              { label:'CO₂ avoided',           value: parseInt(annualCO2Saved).toLocaleString(), unit:'lbs/yr', color:'#7B2D8B' },
              { label:'Equiv. trees planted',  value: Math.round(annualCO2Saved / 48), unit:'trees', color:'#9A3412' },
            ].map((s,i) => (
              <div key={i} style={{padding:'12px',borderRadius:10,background:'var(--bg)',border:'1px solid var(--border)'}}>
                <div style={{fontSize:10,fontWeight:700,color:'var(--text-3)',textTransform:'uppercase',letterSpacing:'.06em',marginBottom:4}}>{s.label}</div>
                <div style={{fontSize:22,fontWeight:700,letterSpacing:-1,color:s.color}}>{s.value}</div>
                <div style={{fontSize:11,color:'var(--text-3)'}}>{s.unit}</div>
              </div>
            ))}
          </div>

          <div className="card-title">Student engagement</div>
          {[
            { icon: Users,       label:'Active this week',   value:`${engagement.activeStudents} / ${engagement.totalStudents} students` },
            { icon: Zap,         label:'Avg streak',         value:`${engagement.avgStreak} days` },
            { icon: Award,       label:'Points redeemed',    value:`${engagement.pointsRedeemed.toLocaleString()} pts` },
            { icon: Wifi,        label:'Smart plug coverage',value:`${engagement.smartPlugCoverage}% of rooms` },
          ].map((e,i) => (
            <div key={i} style={{display:'flex',alignItems:'center',gap:10,padding:'9px 0',borderBottom:i<3?'1px solid var(--border)':'none'}}>
              <div style={{width:30,height:30,borderRadius:8,background:'var(--bg)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <e.icon size={13} color="var(--text-3)"/>
              </div>
              <div style={{flex:1,fontSize:13,color:'var(--text-2)'}}>{e.label}</div>
              <div style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:600,color:'var(--text)'}}>{e.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
