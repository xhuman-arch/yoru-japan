import fs from 'node:fs'

const env = Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(line=>line&&!line.startsWith('#')&&line.includes('=')).map(line=>{const i=line.indexOf('=');return [line.slice(0,i).trim(),line.slice(i+1).trim()]}))
const headers={apikey:env.SUPABASE_SERVICE_ROLE_KEY,Authorization:`Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,'Content-Type':'application/json'}
const expectedHours = { 'tokyo-after-dark':18, 'tokyo-temples-traditional-arts':9, 'ancient-kyoto-temples-tea':9, 'kyoto-golden-hour-photography':6, 'osaka-culinary-deep-dive':10, 'osaka-castle-samurai-history':9, 'hokkaido-powder-onsen':8, 'hokkaido-lavender-flower-season':8, 'okinawa-kerama-marine-experience':8, 'okinawa-ryukyu-kingdom-craft':9 }
const readResponse=await fetch(`${env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/departures?select=id,tour_slug,starts_at`,{headers})
if(!readResponse.ok) throw new Error(await readResponse.text())
const data=await readResponse.json()
let updated=0
for(const departure of data){
  const hour=expectedHours[departure.tour_slug]; if(hour===undefined) continue
  const localHour=Number(new Intl.DateTimeFormat('en-US',{hour:'2-digit',hour12:false,timeZone:'Asia/Tokyo'}).format(new Date(departure.starts_at)))%24
  if(localHour===hour) continue
  const date=departure.starts_at.slice(0,10)
  const corrected=new Date(`${date}T${String(hour).padStart(2,'0')}:00:00+09:00`)
  const updateResponse=await fetch(`${env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/departures?id=eq.${departure.id}`,{method:'PATCH',headers,body:JSON.stringify({starts_at:corrected.toISOString(),sales_close_at:new Date(corrected.getTime()-24*60*60*1000).toISOString()})})
  if(!updateResponse.ok) throw new Error(await updateResponse.text())
  updated++
}
console.log(`Corrected ${updated} departure timestamps.`)
