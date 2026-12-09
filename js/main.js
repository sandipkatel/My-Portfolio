// Page behaviour: portrait, project list and preview.
const projects=projectData.map(([title,kind,text,stack])=>({title,kind,text,stack,img:art(title,900,700)}));
// document.getElementById("portrait").src=art("portrait-sk",800,1000);
const list=document.getElementById("list"),pimg=document.getElementById("pimg"),pcap=document.getElementById("pcap");
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
let active=-1;
function show(i){
  if(i===active)return;active=i;const p=projects[i];
  pimg.src=p.img;pimg.alt="Generated placeholder preview for "+p.title;pimg.style.animation="none";pimg.offsetWidth;pimg.style.animation="";
  pcap.textContent=p.title+", "+p.stack;
  list.querySelectorAll("li").forEach((li,j)=>{
    li.querySelector(".row").setAttribute("aria-pressed",j===i);
    const t=li.querySelector(".txt");if(t)t.remove();
    if(j===i){const e=document.createElement("p");e.className="txt";e.innerHTML=esc(projects[j].text)+" <em>Built with "+esc(projects[j].stack)+".</em>";li.appendChild(e)}
  })
}
projects.forEach((p,i)=>{
  const li=document.createElement("li");
  li.innerHTML=`<button class="row" aria-pressed="false"><span class="ttl">${esc(p.title)}</span><span class="meta">${esc(p.kind)}</span><span class="duo thumb"><img alt="" src="${p.img}"></span></button>`;
  const b=li.querySelector("button");["mouseenter","focus","click"].forEach(ev=>b.addEventListener(ev,()=>show(i)));
  list.appendChild(li)
});
show(0);
