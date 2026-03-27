import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { halls, getHallAvg, getHallTotal, getRoomTotal, RATE_PER_KWH, CO2_PER_KWH, semesterData } from '../data/mockData';

const ranked = [...halls].map(h => ({
  ...h,
  avg: parseFloat(getHallAvg(h).toFixed(1)),
  total: parseFloat(getHallTotal(h).toFixed(1)),
  cost: parseFloat((getHallTotal(h) * RATE_PER_KWH).toFixed(2)),
  co2: parseFloat((getHallTotal(h) * CO2_PER_KWH).toFixed(1)),
  rooms: h.rooms,
})).sort((a,b) => a.avg - b.avg);

const myHallId = 'sanford';
const campusKwh = ranked.reduce((s,h)=>s+h.total,0);
const campusCO2 = (campusKwh * CO2_PER_KWH).toFixed(0);

export default function Leaderboard() {
  return (
    <div className="fade">
      <div className="page-header">
        <h1 className="page-title">Hall Leaderboard</h1>
        <p className="page-sub">4 halls competing · 5 rooms each · 10 students per hall · Spring 2026</p>
      </div>

      <div className="metric-grid fade fade-1">
        {[
          { label:'Campus total', value: campusKwh.toFixed(0), unit:'kWh/week' },
          { label:'CO₂ this week', value: campusCO2, unit:'lbs' },
          { label:'Best hall', value: ranked[0].name.split(' ')[0], unit:'' },
          { label:'Campus avg/room', value: (campusKwh/20).toFixed(1), unit:'kWh' },
        ].map((m,i) => (
          <div className="metric-card" key={i}>
            <div className="metric-label">{m.label}</div>
            <div className="metric-value" style={{fontSize:m.unit===''?18:26}}>{m.value} <span className="metric-unit">{m.unit}</span></div>
          </div>
        ))}
      </div>

      <div className="two-col fade fade-2">
        <div className="card">
          <div className="card-title">Hall rankings — this week</div>
          {ranked.map((h, idx) => {
            const isMe = h.id === myHallId;
            const pct = Math.round((h.avg / 35) * 100);
            return (
              <div key={h.id} style={{padding:'14px 0',borderBottom:idx<ranked.length-1?'1px solid var(--border)':'none',background:isMe?`${h.bg}55`:undefined,margin:isMe?'0 -1.25rem':undefined,padding:isMe?'14px 1.25rem':'14px 0'}}>
                <div style={{display:'flex',alignItems:'center',gap:12}}>
                  <div style={{fontFamily:'var(--mono)',fontSize:18,fontWeight:700,width:28,color:idx===0?'#D97706':idx===1?'#6B7280':idx===2?'#9A3412':'var(--text-3)'}}>
                    {idx+1}
                  </div>
                  <div className="avatar" style={{width:38,height:38,borderRadius:10,background:h.bg,color:h.textColor}}>{h.avatar}</div>
                  <div style={{flex:1}}>
                    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:2}}>
                      <span style={{fontSize:14,fontWeight:600,color:h.color}}>{h.name}</span>
                      {isMe && <span style={{fontSize:11,background:h.bg,color:h.textColor,padding:'2px 8px',borderRadius:99,fontWeight:600}}>your hall</span>}
                    </div>
                    <div style={{fontSize:12,color:'var(--text-3)'}}>{h.rooms.length} rooms · avg {h.avg} kWh/room · ${h.cost} total cost</div>
                    <div className="prog-wrap" style={{marginTop:5}}>
                      <div className="prog-fill" style={{width:`${pct}%`,background:h.color}}/>
                    </div>
                  </div>
                  <span className={`badge ${idx===0?'badge-green':idx===1?'badge-blue':idx===2?'badge-amber':'badge-red'}`}>
                    {idx===0?'Leader':idx===ranked.length-1?'Highest use':`#${idx+1}`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="col-stack">
          <div className="card">
            <div className="card-title">This week's prizes</div>

            {/* How to win */}
            <div style={{background:'var(--bg)',borderRadius:10,padding:'12px',marginBottom:12,border:'1px solid var(--border)'}}>
              <div style={{fontSize:11,fontWeight:700,color:'var(--text-3)',textTransform:'uppercase',letterSpacing:'.06em',marginBottom:6}}>How to win</div>
              <div style={{fontSize:13,color:'var(--text)',lineHeight:1.6}}>
                The hall with the <strong>lowest avg kWh per room</strong> by Friday 11:59pm wins. Every room counts — one wasteful room can cost the whole hall.
              </div>
            </div>

            {/* Current race */}
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,fontWeight:700,color:'var(--text-3)',textTransform:'uppercase',letterSpacing:'.06em',marginBottom:8}}>Current standings</div>
              {ranked.map((h, idx) => {
                const isMe = h.id === myHallId;
                const leader = ranked[0];
                const gap = (h.avg - leader.avg).toFixed(1);
                return (
                  <div key={h.id} style={{display:'flex',alignItems:'center',gap:10,padding:'8px 10px',borderRadius:8,marginBottom:5,background:isMe?'var(--green-light)':'var(--bg)',border:`1px solid ${isMe?'var(--green)':'var(--border)'}`}}>
                    <div style={{fontFamily:'var(--mono)',fontWeight:700,fontSize:14,width:20,color:idx===0?'#D97706':'var(--text-3)',textAlign:'center'}}>{idx+1}</div>
                    <div style={{width:8,height:8,borderRadius:'50%',background:h.color,flexShrink:0}}/>
                    <div style={{flex:1,fontSize:13,fontWeight:isMe?600:400,color:isMe?'var(--green)':'var(--text)'}}>{h.name.split(' ')[0]}</div>
                    <div style={{fontFamily:'var(--mono)',fontSize:12,fontWeight:600,color:'var(--text)'}}>{h.avg} kWh</div>
                    {idx > 0 && <div style={{fontSize:11,color:'#DC2626',fontWeight:600}}>+{gap}</div>}
                    {idx === 0 && <span className="badge badge-green" style={{fontSize:10}}>Leading</span>}
                  </div>
                );
              })}
              {(() => {
                const me = ranked.find(h => h.id === myHallId);
                const leader = ranked[0];
                const gap = (me.avg - leader.avg).toFixed(1);
                if (me.id === leader.id) return (
                  <div style={{marginTop:8,padding:'10px 12px',background:'#D8F3DC',borderRadius:8,fontSize:13,color:'#1B4332',fontWeight:600}}>
                    Sanford is leading! Keep it up through Friday. 🏆
                  </div>
                );
                return (
                  <div style={{marginTop:8,padding:'10px 12px',background:'var(--amber-light)',borderRadius:8,fontSize:13,color:'var(--amber)',lineHeight:1.55}}>
                    Sanford needs to cut <strong>{gap} kWh/room avg</strong> to take the lead from {leader.name.split(' ')[0]}.
                  </div>
                );
              })()}
            </div>

            {/* Prizes */}
            <div style={{fontSize:11,fontWeight:700,color:'var(--text-3)',textTransform:'uppercase',letterSpacing:'.06em',marginBottom:8}}>Prizes</div>
            <div style={{background:'var(--green-light)',borderRadius:10,padding:'12px',textAlign:'center',marginBottom:8,border:'1px solid var(--green)'}}>
              <div style={{fontSize:18,fontWeight:700,color:'var(--green)'}}>🍕 Pizza Party</div>
              <div style={{fontSize:12,color:'var(--text-2)',marginTop:3}}>1st place · Friday 7pm · SoVi Dining · whole hall invited</div>
            </div>
            {[
              {n:'2nd place',rew:'$10 Dining Dollars',sub:'Per room · any dining hall',bg:'#D6E4F0',col:'#0D2B4E'},
              {n:'3rd place',rew:'$5 College Credit',sub:'Per room · applied automatically',bg:'#FFEDD5',col:'#7C2D12'},
            ].map((p,i) => (
              <div key={i} style={{display:'flex',alignItems:'center',gap:10,padding:'9px 12px',background:p.bg,borderRadius:8,marginBottom:6}}>
                <div style={{width:28,height:28,borderRadius:7,background:'white',display:'flex',alignItems:'center',justifyContent:'center',fontSize:11,fontWeight:700,color:p.col,flexShrink:0}}>{i+2}</div>
                <div><div style={{fontSize:13,fontWeight:500,color:p.col}}>{p.rew}</div><div style={{fontSize:11,color:'var(--text-3)'}}>{p.sub}</div></div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-title">Semester avg kWh/room by hall</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={semesterData} margin={{top:4,right:4,left:-28,bottom:0}}>
                <XAxis dataKey="month" tick={{fontSize:11,fill:'var(--text-3)'}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fontSize:11,fill:'var(--text-3)'}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{fontSize:12,borderRadius:8,border:'1px solid var(--border)'}}/>
                <Bar dataKey="sanford" name="Sanford" fill="#2D6A4F" radius={[3,3,0,0]}/>
                <Bar dataKey="hunt"    name="Hunt"    fill="#7B2D8B" radius={[3,3,0,0]}/>
                <Bar dataKey="wallis"  name="Wallis"  fill="#9A3412" radius={[3,3,0,0]}/>
                <Bar dataKey="lynch"   name="Lynch"   fill="#1D4E89" radius={[3,3,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
            <div style={{display:'flex',flexWrap:'wrap',gap:10,marginTop:8}}>
              {[{n:'Sanford',c:'#2D6A4F'},{n:'Hunt',c:'#7B2D8B'},{n:'Wallis',c:'#9A3412'},{n:'Lynch',c:'#1D4E89'}].map(h=>(
                <div key={h.n} style={{display:'flex',alignItems:'center',gap:5,fontSize:11,color:'var(--text-3)'}}>
                  <div style={{width:10,height:10,borderRadius:2,background:h.c}}/>
                  {h.n}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
