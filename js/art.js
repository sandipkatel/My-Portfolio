// Seeded generative placeholder art. Replace with real images when you have them.
function rng(s){s=[...s].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0;return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
function art(seed,w,h){
  const r=rng(seed),c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,`hsl(0 0% ${60+r()*30}%)`);g.addColorStop(1,`hsl(0 0% ${15+r()*25}%)`);
  x.fillStyle=g;x.fillRect(0,0,w,h);
  const mode=Math.floor(r()*3);
  if(mode===0){
    x.fillStyle="#f4f4f4";x.beginPath();x.arc(w*(.2+r()*.6),h*(.2+r()*.2),h*(.08+r()*.1),0,7);x.fill();
    for(let i=0;i<5;i++){x.fillStyle=`hsl(0 0% ${70-i*14}%)`;x.beginPath();x.moveTo(0,h);
      const y=h*(.45+i*.1);for(let t=0;t<=w;t+=20)x.lineTo(t,y+Math.sin(t/w*(3+r()*3)+i*2)*h*.07);x.lineTo(w,h);x.fill()}
  }else if(mode===1){
    for(let i=0;i<14;i++){x.fillStyle=`hsla(0 0% ${r()*100}% / .55)`;x.fillRect(r()*w,0,w*(.02+r()*.08),h)}
    for(let i=0;i<7;i++){x.fillStyle=`hsla(0 0% ${r()*100}% / .7)`;x.beginPath();x.arc(r()*w,r()*h,h*(.05+r()*.2),0,7);x.fill()}
  }else{
    for(let i=0;i<9;i++){x.fillStyle=`hsl(0 0% ${20+r()*70}%)`;const bw=w*(.08+r()*.2);x.fillRect(r()*w,h*(.2+r()*.6),bw,h)}
    x.fillStyle="#fff";for(let i=0;i<40;i++)x.fillRect(r()*w,r()*h,3,6)
  }
  const id=x.getImageData(0,0,w,h),d=id.data;for(let i=0;i<d.length;i+=4){const n=(r()-.5)*28;d[i]+=n;d[i+1]+=n;d[i+2]+=n}x.putImageData(id,0,0);
  return c.toDataURL("image/jpeg",.85)
}
