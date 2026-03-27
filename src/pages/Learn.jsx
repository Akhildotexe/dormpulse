import { halls, ME, getRoomTotal, RATE_PER_KWH, CO2_PER_KWH, WEEKLY_BUDGET } from '../data/mockData';

const hall = halls.find(h => h.id === ME.hallId);
const room = hall.rooms.find(r => r.id === ME.roomId);
const kwh = getRoomTotal(room);
const monthlyCost = (kwh * 4 * RATE_PER_KWH).toFixed(2);
const apartmentAvg = 65;
const peakRate = (RATE_PER_KWH * 1.4).toFixed(3);
const offRate = (RATE_PER_KWH * 0.8).toFixed(3);

const concepts = [
  {
    label: 'What is a kilowatt-hour (kWh)?',
    value: '1 kWh',
    desc: 'One kilowatt-hour = running a 100-watt light bulb for 10 hours straight. Your room used ' + kwh.toFixed(1) + ' kWh this week — enough to power that bulb for ' + Math.round(kwh * 10) + ' hours.',
    color: '#2D6A4F', bg: '#D8F3DC',
  },
  {
    label: 'Cost per kWh in North Carolina',
    value: '$' + RATE_PER_KWH + '/kWh',
    desc: 'NC averages $0.13 per kWh. Your weekly usage of ' + kwh.toFixed(1) + ' kWh costs $' + (kwh * RATE_PER_KWH).toFixed(2) + '. Over a full month thats $' + monthlyCost + ' — a real bill you would pay in an apartment.',
    color: '#1D4E89', bg: '#D6E4F0',
  },
  {
    label: 'Peak vs off-peak hours',
    value: '4pm – 9pm = peak',
    desc: 'Utilities charge more during peak demand hours (4–9pm on weekdays). Peak rate: $' + peakRate + '/kWh. Off-peak rate: $' + offRate + '/kWh. Running your PC and fridge during off-peak hours can save up to 40% on your bill.',
    color: '#9A3412', bg: '#FFEDD5',
  },
  {
    label: 'Your carbon footprint',
    value: (kwh * CO2_PER_KWH).toFixed(1) + ' lbs CO₂',
    desc: 'Every kWh of electricity generates 0.386 lbs of CO₂ from power plants. Your room produced ' + (kwh * CO2_PER_KWH).toFixed(1) + ' lbs this week — equivalent to driving ' + Math.round(kwh * CO2_PER_KWH * 2.3) + ' miles in a gas car.',
    color: '#7B2D8B', bg: '#F3D9FA',
  },
  {
    label: 'What your bill would look like',
    value: '$' + monthlyCost + '/mo',
    desc: 'If you paid your own electricity bill in a real apartment, you\'d owe $' + monthlyCost + ' monthly. The US average for a single person is $65/month. You\'re currently at ' + Math.round((monthlyCost/apartmentAvg)*100) + '% of that — ' + (monthlyCost < apartmentAvg ? 'below average, great job!' : 'above average, try cutting back.'),
    color: '#2D6A4F', bg: '#D8F3DC',
  },
  {
    label: 'Demand charge',
    value: 'Peak wattage matters',
    desc: 'Utilities also charge based on your highest single-hour power draw (demand charge). Running your PC, mini fridge, TV and phone charger simultaneously spikes demand. Stagger your high-wattage appliances to keep demand low.',
    color: '#1D4E89', bg: '#D6E4F0',
  },
];

const appliances = [
  { name: 'Mini fridge', watts: 100, hrs: 24, note: 'Runs 24/7 — biggest hidden drain' },
  { name: 'Gaming PC', watts: 200, hrs: 5, note: 'Sleep mode saves ~60%' },
  { name: 'Laptop', watts: 45, hrs: 6, note: 'Far more efficient than a desktop' },
  { name: 'LED lights', watts: 15, hrs: 8, note: 'Very efficient — not worth worrying about' },
  { name: 'Phone charger', watts: 20, hrs: 2, note: 'Unplug when done to avoid phantom load' },
  { name: 'TV (32")', watts: 35, hrs: 4, note: 'Streaming uses similar power' },
  { name: 'Box fan', watts: 55, hrs: 8, note: 'Much cheaper than AC' },
];

export default function Learn() {
  return (
    <div className="fade">
      <div className="page-header">
        <h1 className="page-title">Learn about electricity</h1>
        <p className="page-sub">Real concepts explained using your actual dorm usage data</p>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:'0.875rem',marginBottom:'1.25rem'}} className="fade fade-1">
        {concepts.map((c,i) => (
          <div key={i} style={{background:c.bg,border:`1px solid ${c.color}30`,borderRadius:'var(--radius)',padding:'1.125rem'}}>
            <div style={{fontSize:10,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.07em',color:c.color,marginBottom:6}}>{c.label}</div>
            <div style={{fontFamily:'var(--mono)',fontSize:20,fontWeight:500,color:c.color,marginBottom:8}}>{c.value}</div>
            <div style={{fontSize:12,color:'#374151',lineHeight:1.6}}>{c.desc}</div>
          </div>
        ))}
      </div>

      <div className="card fade fade-2">
        <div className="card-title">Common dorm appliance power guide</div>
        <table className="dp-table">
          <thead>
            <tr>
              <th>Appliance</th>
              <th>Watts</th>
              <th>Avg hrs/day</th>
              <th>kWh/week</th>
              <th>Cost/week</th>
              <th>Tip</th>
            </tr>
          </thead>
          <tbody>
            {appliances.map((a,i) => {
              const weeklyKwh = ((a.watts * a.hrs * 7) / 1000).toFixed(2);
              const weeklyCost = (weeklyKwh * RATE_PER_KWH).toFixed(2);
              return (
                <tr key={i}>
                  <td style={{fontWeight:500}}>{a.name}</td>
                  <td style={{fontFamily:'var(--mono)'}}>{a.watts}W</td>
                  <td style={{fontFamily:'var(--mono)'}}>{a.hrs}h</td>
                  <td style={{fontFamily:'var(--mono)',fontWeight:600}}>{weeklyKwh}</td>
                  <td style={{fontFamily:'var(--mono)',color:'var(--green)',fontWeight:600}}>${weeklyCost}</td>
                  <td style={{fontSize:12,color:'var(--text-3)'}}>{a.note}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="two-col fade fade-3" style={{marginTop:'1rem'}}>
        <div className="card">
          <div className="card-title">Peak vs off-peak hour guide</div>
          <div style={{display:'flex',flexDirection:'column',gap:6}}>
            {Array.from({length:24},(_,h)=>{
              const isPeak = h>=16 && h<=21;
              const isShoulder = (h>=7 && h<=9) || (h>=22 && h<=23);
              const label = isPeak ? 'PEAK' : isShoulder ? 'SHOULDER' : 'OFF-PEAK';
              const col = isPeak ? '#DC2626' : isShoulder ? '#D97706' : '#2D6A4F';
              const bg = isPeak ? '#FEE2E2' : isShoulder ? '#FFEDD5' : '#D8F3DC';
              const hourStr = h === 0 ? '12am' : h < 12 ? `${h}am` : h === 12 ? '12pm' : `${h-12}pm`;
              return (
                <div key={h} style={{display:'flex',alignItems:'center',gap:8,fontSize:12}}>
                  <span style={{width:44,color:'var(--text-3)',fontFamily:'var(--mono)',fontSize:11}}>{hourStr}</span>
                  <div style={{flex:1,height:18,background:bg,borderRadius:4,border:`1px solid ${col}30`}}/>
                  <span style={{width:72,fontSize:10,fontWeight:700,color:col}}>{label}</span>
                  <span style={{fontFamily:'var(--mono)',fontSize:11,color:'var(--text-3)',width:56,textAlign:'right'}}>
                    ${isPeak ? peakRate : isShoulder ? RATE_PER_KWH : offRate}/kWh
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <div className="card-title">What your bill would look like in an apartment</div>
          <div style={{background:'var(--bg)',borderRadius:10,padding:'1rem',marginBottom:12,fontFamily:'var(--mono)',fontSize:12,lineHeight:2}}>
            <div style={{fontWeight:700,fontSize:14,marginBottom:8,fontFamily:'Sora'}}>Monthly Electricity Bill — Simulated</div>
            <div style={{display:'flex',justifyContent:'space-between',borderBottom:'1px solid var(--border)',paddingBottom:6,marginBottom:6}}>
              <span style={{color:'var(--text-2)'}}>Energy charge</span>
              <span>{(kwh*4).toFixed(1)} kWh × $0.13</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between'}}>
              <span style={{color:'var(--text-2)'}}>Delivery fee</span><span>$8.50</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between'}}>
              <span style={{color:'var(--text-2)'}}>Taxes &amp; fees</span><span>$2.10</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',borderTop:'1px solid var(--border)',marginTop:6,paddingTop:6,fontWeight:700,fontSize:14}}>
              <span>Total due</span>
              <span style={{color:'var(--green)'}}>${(parseFloat(monthlyCost)+8.5+2.1).toFixed(2)}</span>
            </div>
          </div>
          <div style={{fontSize:12,color:'var(--text-2)',lineHeight:1.65}}>
            The US average one-bedroom electricity bill is <strong>$65/month</strong>. Your simulated bill of <strong>${(parseFloat(monthlyCost)+10.6).toFixed(2)}</strong> puts you <strong style={{color:parseFloat(monthlyCost)<55?'var(--green)':'var(--amber)'}}>{parseFloat(monthlyCost)<55?'below':'near'} average</strong> — a skill that will save you hundreds per year when you live alone.
          </div>
        </div>
      </div>
    </div>
  );
}
