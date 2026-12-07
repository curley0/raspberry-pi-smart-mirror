Module.register("MMM-MirrorData", {
 defaults: {kind: "weather", latitude: 54.6003, longitude: -7.2984},
 start() { this.dataValue = null; this.refresh(); setInterval(() => this.refresh(), this.config.kind === "spotify" ? 5000 : 300000); },
 refresh() { this.sendSocketNotification("MIRROR_REQUEST", {id: this.identifier, ...this.config}); },
 socketNotificationReceived(n,p) { if(n === "MIRROR_RESULT" && p.id === this.identifier) {this.dataValue=p.data; this.updateDom(0);} },
 getDom() {
  const root=document.createElement("div"); root.className="mirror-data "+this.config.kind;
  const d=this.dataValue; const add=(t,c,parent=root)=>{const e=document.createElement("div"); e.className=c||""; e.textContent=t; parent.appendChild(e); return e;};
  if(!d || d.error) {add(d?.error || "Loading…", "dimmed small"); return root;}
  if(this.config.kind === "weather") {add(`${d.temperature_2m}°`,"large bright"); add(`Feels like ${d.apparent_temperature}°`); add(`Humidity ${d.relative_humidity_2m}% · Wind ${d.wind_speed_10m} km/h`,"small");}
  if(this.config.kind === "forecast") {root.classList.add("forecast-row"); d.time.forEach((day,i)=>{const cell=add("","forecast-cell"); add(new Date(day+"T12:00:00").toLocaleDateString("en-GB",{weekday:"short"}),"small",cell); add(`${d.temperature_2m_max[i]}° / ${d.temperature_2m_min[i]}°`,"",cell); add(`${d.precipitation_probability_max[i]}% rain`,"small",cell);});}
  if(this.config.kind === "quote") add(d.text,"quote-text");
  if(this.config.kind === "stocks") d.forEach(s=>add(`${s.symbol}  $${s.price.toFixed(2)}  ${s.change>=0?"+":""}${s.change.toFixed(2)}%`,s.change>=0?"positive":"negative"));
  if(this.config.kind === "spotify") {if(!d.title){add("Nothing playing","small");return root;} const info=add("","track-info"); add(d.title,"bright",info); add(d.artist,"small",info); const bar=document.createElement("progress");bar.max=d.duration||1;bar.value=d.progress||0;info.appendChild(bar); if(d.image){const img=document.createElement("img");img.src=d.image;img.alt="Album artwork";root.appendChild(img);}}
  return root;
 }
});
