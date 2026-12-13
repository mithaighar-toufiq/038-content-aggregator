
"use strict";
var FEEDS=[
{id:1,cat:"Technology",src:"Circuit Weekly",date:"2026-12-10",mins:6,title:"Small models, big phones: on-device AI grows up",sum:"New chips run capable language models entirely offline, shifting privacy debates from the cloud to the handset.",body:"Chipmakers spent the year shrinking models instead of growing data centres. The result: translation, summarisation and photo search that never leave the device. Developers say the hard part is no longer raw power but memory bandwidth, and users gain speed and privacy in the bargain."},
{id:2,cat:"Technology",src:"Circuit Weekly",date:"2026-12-08",mins:4,title:"The humble RSS feed refuses to die",sum:"A generation of readers rediscovered chronological feeds as algorithmic timelines grew noisier.",body:"Feed readers report steady growth for the third year running. Their pitch is simple: you choose the sources, the software shows everything in order, and nobody optimises for outrage. Publishers, tired of renting their audience, are quietly promoting their feeds again."},
{id:3,cat:"Technology",src:"Dev Gazette",date:"2026-12-05",mins:8,title:"Local-first software: your data, your disk",sum:"Apps that work offline and sync later are winning over teams burned by outages and lock-in.",body:"Local-first design flips the usual architecture: the copy on your device is the real one, and the server is just a meeting point. Conflict-free data types made collaboration feasible, and a wave of note, task and design tools now treats the network as optional."},
{id:4,cat:"Science",src:"Orbital Review",date:"2026-12-09",mins:7,title:"A telescope the size of a city block listens for gravity",sum:"Interferometers keep getting more sensitive, and the universe keeps answering.",body:"By stretching laser arms over kilometres of vacuum, physicists can feel ripples smaller than a proton. Each upgrade opens a new band of the gravitational sky, from colliding black holes to the faint hum of the early universe."},
{id:5,cat:"Science",src:"Field Notes",date:"2026-12-03",mins:5,title:"Mangroves beat concrete at holding back the sea",sum:"Coastal wetlands absorb storm surge better than sea walls in a decade-long study.",body:"Researchers compared storm damage along matched stretches of coastline and found mangrove belts cut flooding dramatically while also nurserying fish and storing carbon. The cheapest sea defence, it turns out, is one that grows."},
{id:6,cat:"Science",src:"Field Notes",date:"2026-11-28",mins:6,title:"Sleep debt is real, and weekends cannot repay it",sum:"A large cohort study finds cognition tracks cumulative sleep, not last night's total.",body:"Participants who slept short all week and long on weekends still tested like the chronically tired. The authors argue sleep behaves less like a bank account and more like a daily requirement that quietly compounds when missed."},
{id:7,cat:"Business",src:"Ledger Post",date:"2026-12-11",mins:4,title:"Four-day weeks survive contact with the quarterly report",sum:"Pilot firms report flat output and lower attrition after a full year.",body:"The longest-running four-day-week pilots now have a year of data. Revenue held steady, sick days fell, and resignations dropped sharply. Sceptics note the firms volunteered, but even they concede the meeting purge did real work."},
{id:8,cat:"Business",src:"Ledger Post",date:"2026-12-01",mins:6,title:"Repair cafés become a supply chain",sum:"Independent repairers are organising parts pools to compete with manufacturer networks.",body:"What began as weekend fix-it meetups now runs shared parts inventories across three cities. The co-operative model keeps phones, bikes and appliances alive longer and keeps repair money in the neighbourhood."},
{id:9,cat:"Business",src:"Market Wire",date:"2026-11-25",mins:5,title:"Small exporters find buyers without the trade fair",sum:"Video-first marketplaces let tiny workshops sell across borders.",body:"A two-person ceramics studio can now demo live to buyers on three continents before breakfast. Logistics platforms handle the paperwork that once required an agent, and margins that trade fairs used to eat stay with the maker."},
{id:10,cat:"Culture",src:"The Margin",date:"2026-12-07",mins:9,title:"In praise of the public library's quiet radicalism",sum:"Free rooms, free books, free internet: the last indoor place that wants nothing from you.",body:"Libraries lend tools, host toddler chaos and help grandparents video-call family. Their radicalism is procedural: everyone is a member, nothing is upsold, and the heating is on. Cities that fund them well keep rediscovering why."},
{id:11,cat:"Culture",src:"The Margin",date:"2026-11-30",mins:6,title:"Film photography's second act is about slowness",sum:"Young photographers are choosing 36 frames and a week's wait on purpose.",body:"The constraint is the point. With no preview screen, shooters compose carefully and accept surprises. Labs that nearly closed now run waiting lists, and camera repairers have become local celebrities."},
{id:12,cat:"Culture",src:"Stage Left",date:"2026-11-22",mins:5,title:"Street theatre takes the night bus route",sum:"A travelling troupe performs one stop at a time, and commuters stay for the ending.",body:"The play is built around the route: each stop a scene, each passenger a potential chorus member. Drivers report the last bus of the night has never been this punctual or this applauded."},
{id:13,cat:"Sport",src:"Full Time",date:"2026-12-06",mins:4,title:"The data analyst is football's new playmaker",sum:"Recruitment models now find starters in leagues scouts never visited.",body:"Clubs trawl event data from dozens of competitions to spot undervalued players before rivals do. The edge is shrinking as everyone buys the same feeds, so the smartest teams now guard their models like tactics."},
{id:14,cat:"Sport",src:"Full Time",date:"2026-11-27",mins:6,title:"Marathon fields keep getting faster and older",sum:"Masters runners are rewriting age-group records with science and patience.",body:"Better shoes help, but coaches credit training that respects recovery: more easy miles, strength work, and sleep treated as a session. The result is forty-somethings running times that once won races outright."},
{id:15,cat:"Sport",src:"Open Water",date:"2026-11-20",mins:5,title:"Cold-water swimming clubs triple in five years",sum:"Winter dips, once a dare, are now a weekly ritual with waiting lists.",body:"Members describe the appeal plainly: ten minutes of total presence, then tea. Clubs emphasise safety briefings and buddy rules as the sport mainstreams, and lakeside towns are adding changing shelters."},
{id:16,cat:"Technology",src:"Dev Gazette",date:"2026-11-18",mins:7,title:"Passkeys finally feel boring, which is the point",sum:"Sign-in without passwords crossed from novelty to default this year.",body:"The best security feature is the one nobody notices. Passkeys sync across devices, resist phishing by design, and have quietly removed the password reset dance from millions of mornings."},
{id:17,cat:"Science",src:"Orbital Review",date:"2026-11-15",mins:8,title:"Ocean robots map the twilight zone",sum:"Autonomous gliders are surveying the least-known layer of the sea.",body:"Between sunlit surface and abyss lies a dim band teeming with life that migrates nightly. Glider fleets now track it for months at a time, rewriting estimates of how much carbon the ocean carries down."},
{id:18,cat:"Business",src:"Market Wire",date:"2026-11-12",mins:4,title:"The corner shop learns the spreadsheet",sum:"Neighbourhood retailers adopt inventory tools once reserved for chains.",body:"Cheap sensors and simple dashboards tell owners what sells by the hour. Waste falls, shelves stay full of the right things, and the corner shop's real advantage — knowing its customers — finally has data to match."}
];
var $=function(id){return document.getElementById(id);};
function load(k){try{return JSON.parse(localStorage.getItem(k)||"[]");}catch(e){return[];}}
var bookmarks=load("tousi038_bookmarks"),readIds=load("tousi038_read");
var activeCat="All",onlyBm=false;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function save(){try{localStorage.setItem("tousi038_bookmarks",JSON.stringify(bookmarks));
 localStorage.setItem("tousi038_read",JSON.stringify(readIds));}catch(e){}}
function visible(){
 var q=$("q").value.trim().toLowerCase();
 var rows=FEEDS.filter(function(a){
  return (activeCat==="All"||a.cat===activeCat)&&(!onlyBm||bookmarks.indexOf(a.id)>-1)&&
   (!q||(a.title+" "+a.sum+" "+a.src+" "+a.cat).toLowerCase().indexOf(q)>-1);});
 var s=$("sort").value;
 rows.sort(function(a,b){return s==="old"?a.date.localeCompare(b.date):
  s==="read"?a.mins-b.mins:s==="source"?a.src.localeCompare(b.src):b.date.localeCompare(a.date);});
 return rows;
}
function render(){
 var rows=visible();
 $("stats").textContent="Showing "+rows.length+" of "+FEEDS.length+" sample articles · "+
  bookmarks.length+" bookmarked · "+readIds.length+" read";
 $("grid").innerHTML=rows.map(function(a){var bm=bookmarks.indexOf(a.id)>-1,rd=readIds.indexOf(a.id)>-1;
  return "<article><p class=\"kicker\">"+esc(a.cat)+" · "+esc(a.src)+"</p><h2>"+esc(a.title)+"</h2>"+
  '<p class="meta">'+a.date+" · "+a.mins+" min read"+(rd?" · read":"")+"</p><p>"+esc(a.sum)+"</p>"+
  '<button class="bm'+(bm?" on":"")+'" data-bm="'+a.id+'" aria-pressed="'+bm+'">'+(bm?"Bookmarked":"Bookmark")+"</button> "+
  '<button class="read" data-read="'+a.id+'">Read sample</button></article>';}).join("");
 $("empty").innerHTML=rows.length?"":'<div class="empty">No sample articles match. Try another category, clear the search, or turn off Bookmarks only.</div>';
 Array.prototype.forEach.call(document.querySelectorAll("[data-bm]"),function(b){
  b.addEventListener("click",function(){var id=+b.getAttribute("data-bm"),i=bookmarks.indexOf(id);
   if(i>-1)bookmarks.splice(i,1);else bookmarks.push(id);save();render();});});
 Array.prototype.forEach.call(document.querySelectorAll("[data-read]"),function(b){
  b.addEventListener("click",function(){openArticle(+b.getAttribute("data-read"));});});
}
function openArticle(id){
 var a=FEEDS.filter(function(x){return x.id===id;})[0];if(!a)return;
 if(readIds.indexOf(id)<0){readIds.push(id);save();}
 $("rKick").textContent=a.cat+" · "+a.src;$("rTitle").textContent=a.title;
 $("rMeta").textContent=a.date+" · "+a.mins+" min read (sample)";
 $("rBody").textContent=a.body;
 var dlg=$("reader");
 if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","");
 render();
}
(function init(){
 var cats=["All"];FEEDS.forEach(function(a){if(cats.indexOf(a.cat)<0)cats.push(a.cat);});
 $("cats").innerHTML=cats.map(function(c){return '<button class="chip'+(c==="All"?" on":"")+'" data-cat="'+esc(c)+'">'+esc(c)+"</button>";}).join("");
 Array.prototype.forEach.call(document.querySelectorAll("[data-cat]"),function(b){
  b.addEventListener("click",function(){activeCat=b.getAttribute("data-cat");
   Array.prototype.forEach.call(document.querySelectorAll("[data-cat]"),function(x){x.classList.toggle("on",x===b);});
   render();});});
 $("q").addEventListener("input",render);$("sort").addEventListener("change",render);
 $("onlyBm").addEventListener("click",function(){onlyBm=!onlyBm;
  $("onlyBm").classList.toggle("on",onlyBm);$("onlyBm").setAttribute("aria-pressed",onlyBm);render();});
 $("rClose").addEventListener("click",function(){var d=$("reader");if(d.close)d.close();else d.removeAttribute("open");});
 render();
})();
window.App038={feeds:FEEDS,visible:visible,openArticle:openArticle};
