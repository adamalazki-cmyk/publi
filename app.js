"use strict";
const $=id=>document.getElementById(id);
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>n==null?"Unknown":Number(n.toFixed(2)).toString();
const capfmt=rows=>rows.length&&!rows.some(p=>p.mw!=null)?"—":fmt(rows.reduce((sum,p)=>sum+(p.mw??0),0));
const capBand=p=>p.mw==null?"Not reported":p.mw<1?"< 1 MW":p.mw<5?"1–5 MW":p.mw<10?"5–10 MW":"10+ MW";
const projectRefClass=p=>p.refrigerantClass||refClass(p.refrigerant);
const refClass=r=>!r?"Not reported":/ammonia|co2|hydrocarbon|natural/i.test(r)?"Natural":/^(R-?)?515B$/i.test(r)?"Other / blend":/1234/i.test(r)?"HFO":/134a/i.test(r)?"HFC":"Other / blend";
const specs=[
 ["status","Project status",p=>p.status,["O","C","P"],v=>statusNames[v]],
 ["source","Heat source",p=>p.source],
 ["application","Application",p=>p.application||"Not reported"],
 ["class","Refrigerant class",p=>projectRefClass(p),["Natural","HFO","HFC","Other / blend","Not reported"]],
 ["refrigerant","Refrigerant",p=>p.refrigerant||"Not reported"],
 ["manufacturer","Manufacturer",p=>p.manufacturer||"Not reported"],
 ["capacity","Capacity range",capBand,["< 1 MW","1–5 MW","5–10 MW","10+ MW","Not reported"]],
 ["data","Data status",p=>p.provisional?"Provisional addition":"Registered project"]
];
const filters={};let query="",view="map",selected=null,visible=projects,legendCollapsed=innerWidth<=850;
const aliases=p=>({Ammonia:"R717 ammonia",CO2:"R744 carbon dioxide","R-134a":"R134a","Hydrocarbon":"hydrocarbon","R1234ze":"R1234ze HFO"}[p.refrigerant]||"");
const searchMatches=p=>query.trim().toLowerCase().split(/\s+/).every(t=>[p.name,p.location,p.operator,p.developer,p.manufacturer,p.refrigerant,projectRefClass(p),p.source,p.application,statusNames[p.status],aliases(p)].join(" ").toLowerCase().includes(t));
for(const [key,title,get,order,label] of specs){
 const values=order||[...new Set(projects.map(get))].sort((a,b)=>a.localeCompare(b));
 filters[key]=new Set();
 const d=document.createElement("details");d.className="filter";d.dataset.key=key;
 d.innerHTML='<summary><span>'+esc(title)+'</span><span class="filter-summary-right"><span class="filter-number"></span><span class="chev">⌄</span></span></summary><div class="filter-options"><div class="filter-tools"><button class="text-button" data-action="all">Select all</button><button class="text-button" data-action="clear">Clear</button></div>'+values.map((v,i)=>'<label><input type="checkbox" data-value="'+esc(v)+'"><span>'+esc(label?label(v):v)+'</span><span class="option-count" data-for="'+esc(v)+'"></span></label>').join("")+'</div>';
 d.addEventListener("change",e=>{if(e.target.matches("input")){if(e.target.checked)filters[key].add(e.target.dataset.value);else filters[key].delete(e.target.dataset.value);update()}});
 d.addEventListener("click",e=>{const a=e.target.dataset.action;if(a){filters[key]=new Set(a==="all"?values:[]);update()}});
 $("filters").append(d);
}
function matches(p,except){return searchMatches(p)&&specs.every(([k,,get])=>k===except||filters[k].size===0||filters[k].has(get(p)))}
function groupCount(){return Object.values(filters).filter(s=>s.size).length}
function update(){
 visible=projects.filter(p=>matches(p));
 const total=visible.reduce((s,p)=>s+(p.mw||0),0);
 const unknown=visible.filter(p=>p.mw==null).length, provisional=visible.filter(p=>p.provisional).length;
 $("dataSummary").textContent=provisional+" provisional · "+unknown+" capacity not reported";
 $("capacity").title=unknown+" matching projects have no reported capacity; excluded from total.";
 $("count").textContent=visible.length;$("capacity").innerHTML=capfmt(visible)+" <small>MW</small>";
 $("mobileCount").textContent=visible.length+" project"+(visible.length===1?"":"s");$("mobileCapacity").textContent=capfmt(visible)+" MW reported";
 $("filterBadge").textContent=groupCount()? "("+groupCount()+")":"";$("mobileFilterCount").textContent=groupCount()?groupCount():"";
 for(const [key,,get] of specs){
  const elem=document.querySelector('[data-key="'+key+'"]');elem.querySelector(".filter-number").textContent=filters[key].size?filters[key].size+" selected":"";
  elem.querySelectorAll("input").forEach(i=>i.checked=filters[key].has(i.dataset.value));
  elem.querySelectorAll(".option-count").forEach(s=>s.textContent=projects.filter(p=>matches(p,key)&&get(p)===s.dataset.for).length);
 }
 $("legendRows").innerHTML=Object.keys(statusNames).map(s=>{const rows=visible.filter(p=>p.status===s);return '<div class="legend-row"><span><i class="dot" style="--status:'+statusColors[s]+'"></i>'+statusNames[s]+'</span><span>'+rows.length+'</span><span>'+capfmt(rows)+'</span></div>'}).join("");
 $("noMatch").classList.toggle("hidden",visible.length!==0||view==="list");
 if(selected&&!visible.includes(selected))closeDetail();
 renderList();renderMarkers();
}
function reset(){query="";$("search").value=$("mobileSearch").value="";for(const k in filters)filters[k].clear();update()}
$("reset").onclick=$("emptyReset").onclick=reset;
for(const id of ["search","mobileSearch"]){$(id).addEventListener("input",e=>{query=e.target.value;$(id==="search"?"mobileSearch":"search").value=query;update()});$(id).addEventListener("keydown",e=>{if(e.key==="Enter"&&visible.length===1){showProject(visible[0],true)}})}
function renderList(){
 const order=$("sort").value;const data=[...visible].sort((a,b)=>order==="largest"?(b.mw??-1)-(a.mw??-1):order==="smallest"?(a.mw??Infinity)-(b.mw??Infinity):order==="year"?(b.year||0)-(a.year||0):a.name.localeCompare(b.name));
 $("listCount").textContent=data.length+" of "+projects.length+" projects · reported capacities";
 $("projectList").replaceChildren();
 if(!data.length){$("projectList").innerHTML='<p style="padding:25px 0;color:#aebbc1">No projects match the current filters.</p>';return}
 data.forEach(p=>{let b=document.createElement("button");b.className="project-row";b.style.setProperty("--status",statusColors[p.status]);b.innerHTML='<span><strong class="project-name">'+esc(p.name)+'</strong>'+(p.provisional?'<span class="provisional-tag">Provisional</span>':'')+'<span class="project-meta">'+esc(p.location)+' · '+esc(p.source)+'</span></span><span class="project-status"><i class="dot"></i>'+statusNames[p.status]+'</span><span class="project-mw">'+(p.mw==null?"—":fmt(p.mw)+" MW")+'</span><span class="next" aria-hidden="true">›</span>';b.onclick=()=>showProject(p,false);$("projectList").append(b)})
}
$("sort").onchange=renderList;
function showView(v){
 $("siteMap").toggleAttribute("aria-current",v==="map");if(v==="map")$("siteMap").setAttribute("aria-current","page");$("siteProjects").toggleAttribute("aria-current",v==="list");if(v==="list")$("siteProjects").setAttribute("aria-current","page");
 const params=new URLSearchParams(location.search);if(v==="list")params.set("view","list");else params.delete("view");history.replaceState(null,"",location.pathname+(params.size?"?"+params:""));
 view=v;$("listView").classList.toggle("hidden",v!=="list");
 for(const id of ["mapTab","mobileMap"])$(id).setAttribute("aria-pressed",v==="map");
 for(const id of ["listTab","mobileList"])$(id).setAttribute("aria-pressed",v==="list");
 for(const selector of [".legend",".map-actions",".map-notice"]){document.querySelector(selector).classList.toggle("hidden",v!=="map")}
 closeDetail();closeFilters();if(v==="map"){map.invalidateSize();renderMarkers()}update();
}
$("mapTab").onclick=$("mobileMap").onclick=()=>showView("map");
$("listTab").onclick=$("mobileList").onclick=()=>showView("list");
function closeFilters(){const wasOpen=$("sidebar").classList.contains("open");$("sidebar").classList.remove("open");$("backdrop").classList.add("hidden");$("mobileFilters").setAttribute("aria-expanded","false");if(wasOpen)$("mobileFilters").focus()}
$("mobileFilters").onclick=()=>{$("sidebar").classList.add("open");$("mobileFilters").setAttribute("aria-expanded","true");$("backdrop").classList.remove("hidden");$("closeFilters").focus()};
$("closeFilters").onclick=$("backdrop").onclick=closeFilters;
let detailFocus=null;
function closeDetail(){const wasOpen=selected!==null;selected=null;$("detail").classList.add("hidden");const params=new URLSearchParams(location.search);params.delete("project");history.replaceState(null,"",location.pathname+(params.size?"?"+params:""));if(wasOpen&&detailFocus?.isConnected)detailFocus.focus()}
function showProject(p,focusMap){
 if(focusMap&&view!=="map")showView("map");
 if(!selected)detailFocus=document.activeElement;selected=p;const s=$("detail");s.style.setProperty("--status",statusColors[p.status]);
 const row=(name,value)=>'<div class="spec"><span>'+esc(name)+'</span><strong>'+esc(value||"Not reported")+'</strong></div>';
 const provenance=(p.provisional?'<span class="provisional-tag">Provisional research record</span>':'')+'<p class="provenance">'+esc(p.note||"Project specifications have not been independently verified.")+' Coordinates are approximate, not surveyed plant locations. Snapshot 22 Dec 2026.</p>'+(p.references.length?'<ul class="reference-list">'+p.references.map(r=>'<li><a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.label)+'</a></li>').join("")+'</ul>':'<p class="provenance">External reference not yet recorded.</p>');
 s.innerHTML='<div class="detail-top"><h2>'+esc(p.name)+'</h2><button class="icon" id="closeDetail" aria-label="Close project details">×</button></div><div class="subline"><span class="status-badge"><i class="dot"></i>'+statusNames[p.status]+'</span><span>'+esc(p.location)+ '</span></div>'+projectPhoto(p)+'<div class="detailmetrics"><div><span>Reported capacity</span><strong>'+(p.mw==null?"—":fmt(p.mw)+" MW")+'</strong></div><div><span>Flow temperature</span><strong>'+(p.temp?p.temp+" °C":"—")+'</strong></div></div><h3>Technical specification</h3>'+row("Heat source",p.source)+row("Application",p.application)+row("Refrigerant",p.refrigerant)+row("Refrigerant class",projectRefClass(p))+row("Manufacturer",p.manufacturer)+'<h3>Project delivery</h3>'+row("Operator",p.operator)+(p.developer?row("Developer / sponsor",p.developer):"")+row(p.status==="O"?"Commissioned":"Planned year",p.year)+'<h3>Data and references</h3>'+provenance+'<div class="detail-actions"><button id="locate">Locate on map</button><button id="share">Copy project link</button></div><a class="crosslink" href="/intelligence/?project='+p.slug+'#directory">View in Industry Intelligence</a>';
 s.classList.remove("hidden");photoFallback(s);$("closeDetail").onclick=closeDetail;$("closeDetail").focus({preventScroll:true});
 $("locate").onclick=()=>{if(view!=="map")showView("map");showProject(p,true)};
 $("share").onclick=async()=>{const u=location.origin+location.pathname+"#"+p.slug;try{await navigator.clipboard.writeText(u);$("share").textContent="Link copied"}catch{window.prompt("Copy this project link:",u)}};
 history.replaceState(null,"",location.pathname+location.search+"#"+p.slug);
 if(focusMap){map.setView([p.lat,p.lng],Math.max(map.getZoom(),10),{animate:false});if(innerWidth>850)map.panBy([Math.min(175,map.getSize().x*.2),0],{animate:false});else map.panBy([0,Math.min(90,map.getSize().y*.2)],{animate:false})}
}
document.querySelectorAll("[data-about]").forEach(b=>b.onclick=()=>$("about").showModal());document.querySelector(".dialog-close").onclick=()=>$("about").close();
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!$("detail").classList.contains("hidden"))closeDetail();else closeFilters()}});
const map=L.map("map",{zoomControl:false,attributionControl:true,minZoom:4,maxZoom:18,zoomSnap:0.1,zoomDelta:1,preferCanvas:true});L.control.zoom({position:"bottomright"}).addTo(map);
map.createPane("fallback");map.getPane("fallback").style.zIndex=190;
const ukOutline=[[50.06,-5.7],[50.2,-5.1],[50.4,-4.2],[50.25,-3.7],[50.65,-2.45],[50.72,-1.8],[50.75,-0.5],[50.75,0.35],[51.1,1.4],[51.42,1.1],[51.49,0.45],[51.68,0.95],[52.03,1.55],[52.67,1.62],[53.0,0.2],[53.4,0.05],[53.63,-0.15],[54.0,-0.1],[54.55,-0.9],[54.95,-1.35],[55.4,-1.6],[55.8,-2.1],[56.0,-2.65],[56.45,-2.65],[57.1,-1.85],[57.7,-2.0],[57.65,-3.2],[58.0,-3.9],[58.65,-3.1],[58.47,-4.9],[58.0,-5.2],[57.6,-5.8],[57.2,-5.7],[56.75,-6.1],[56.4,-5.4],[56.0,-5.55],[55.3,-5.7],[55.0,-4.9],[54.7,-4.8],[54.65,-3.4],[54.0,-3.1],[53.7,-3.1],[53.4,-3.1],[53.3,-4.4],[52.8,-4.7],[52.2,-4.15],[51.95,-5.2],[51.65,-5.0],[51.45,-3.5],[51.55,-3.0],[51.4,-2.7],[51.2,-3.1],[51.15,-4.2],[50.7,-4.65],[50.06,-5.7]];
const ireland=[[51.4,-10.4],[52.1,-10.4],[53,-9.4],[54,-10.0],[54.3,-9.3],[55.2,-8.0],[55.4,-6.9],[54.6,-5.5],[54.1,-6.1],[53.35,-6.0],[52.3,-6.3],[51.5,-9.4]];
const continent=[[48,-5],[48.6,-4.5],[48.8,-3],[49.65,-1.8],[49.75,0.2],[50.13,1.4],[51.2,2.5],[51.6,3.7],[53.5,5.5],[54.5,8.6],[58,13],[60,14],[60,25],[45,25],[45,-5]];
for(const poly of [ukOutline,ireland,continent])L.polygon(poly,{pane:"fallback",color:"#bec8cb",weight:1,fillColor:"#f5f6f4",fillOpacity:1,interactive:false}).addTo(map);
// CARTO Positron, matching the existing UK Heat Pump Map's public browser tile configuration.
// This is a client-side basemap key for the same project; retain attribution and check
// permitted domain restrictions / shared tile quota before public deployment.
const tiles=L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png?key=cb1_2y6c_1_bcbe2bde9d1ea199a7c53f0c",{subdomains:"abcd",maxNativeZoom:20,maxZoom:20,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, © <a href="https://carto.com/attributions">CARTO</a>',errorTileUrl:""}).addTo(map);
let tileSuccess=false;tiles.on("tileload",()=>{tileSuccess=true;$("mapNotice").textContent="Approximate project locations"});tiles.on("tileerror",()=>{if(!tileSuccess)$("mapNotice").textContent="Schematic basemap · approximate locations"});
// Fit Great Britain and Northern Ireland at fractional zoom, leaving the full mainland visible.
const ukBounds=L.latLngBounds([[49.95,-8.28],[58.8,2.02]]);
function overview(){const compact=map.getSize().x<600;map.fitBounds(ukBounds,{paddingTopLeft:compact?[12,14]:[18,18],paddingBottomRight:compact?[12,14]:[18,18],animate:false})}
overview();$("homeMap").onclick=()=>{closeDetail();overview()};
const markers=L.layerGroup().addTo(map);
function renderMarkers(){
 markers.clearLayers();if(!visible.length)return;
 const groups=[];const zoom=map.getZoom(),threshold=zoom<8?43:zoom<11?30:15;
 for(const p of visible){const point=map.latLngToLayerPoint([p.lat,p.lng]);const found=groups.find(g=>point.distanceTo(g.point)<threshold);if(found)found.members.push(p);else groups.push({point,members:[p]})}
 for(const g of groups){const members=g.members;const lat=members.reduce((s,p)=>s+p.lat,0)/members.length,lng=members.reduce((s,p)=>s+p.lng,0)/members.length;
  if(members.length===1){const p=members[0];const icon=L.divIcon({className:"project-pin",html:'<span class="marker-center" style="--status:'+statusColors[p.status]+'"></span>',iconSize:[29,29],iconAnchor:[14,14]});const marker=L.marker([lat,lng],{icon,title:p.name+" · "+statusNames[p.status],alt:p.name,keyboard:true}).addTo(markers);marker.on("click",()=>showProject(p,false));marker.bindTooltip(esc(p.name)+" · "+(p.mw==null?"Capacity unknown":fmt(p.mw)+" MW"));marker.getElement()?.setAttribute("aria-label",p.name+" "+statusNames[p.status]);marker.getElement()?.setAttribute("role","button");
  }else{let start=0;const gradient=Object.keys(statusNames).filter(s=>members.some(p=>p.status===s)).map(s=>{const end=start+members.filter(p=>p.status===s).length/members.length*100;const seg=statusColors[s]+" "+start+"% "+end+"%";start=end;return seg}).join(",");const icon=L.divIcon({className:"project-pin cluster-pin",html:"<span>"+members.length+"</span>",iconSize:[38,38],iconAnchor:[19,19]});const marker=L.marker([lat,lng],{icon,title:members.length+" projects",keyboard:true}).addTo(markers);marker.getElement()?.style.setProperty("--gradient",gradient);marker.getElement()?.setAttribute("aria-label",members.length+" projects, select to explore");marker.getElement()?.setAttribute("role","button");marker.on("click",()=>{if(zoom<13){map.setView([lat,lng],zoom+2,{animate:false})}else{const list=members.map(p=>'<button class="cluster-choice" style="display:block;color:#fff;background:#30383d;margin:5px;padding:9px;text-align:left" data-slug="'+esc(p.slug)+'">'+esc(p.name)+'</button>').join("");L.popup().setLatLng([lat,lng]).setContent('<div style="color:#222;font-weight:600">'+members.length+' projects</div>'+list).openOn(map);document.querySelectorAll(".cluster-choice").forEach(b=>b.onclick=()=>{map.closePopup();showProject(projects.find(p=>p.slug===b.dataset.slug),false)})}})}
 }
}
map.on("zoomend moveend",renderMarkers);
function toggleLegend(){legendCollapsed=!legendCollapsed;document.querySelector(".legend").classList.toggle("collapsed",legendCollapsed);$("legendToggle").textContent=legendCollapsed?"Show totals":"Hide totals";$("legendToggle").setAttribute("aria-expanded",!legendCollapsed)}
$("legendToggle").onclick=toggleLegend;if(legendCollapsed){legendCollapsed=false;toggleLegend()}
update();
const initial=projects.find(p=>"#"+p.slug===location.hash||p.slug===new URLSearchParams(location.search).get("project")); const initialView=new URLSearchParams(location.search).get("view");if(initialView==="list")showView("list");if(initial)showProject(initial,initialView!=="list");
 $("siteMap").onclick=e=>{e.preventDefault();showView("map")};$("siteProjects").onclick=e=>{e.preventDefault();showView("list")};
