const tree=document.getElementById('tree'),status=document.getElementById('status'),add=document.getElementById('add'),fill=document.getElementById('fill');
const widths=[1,3,5,3,5,7,5,7,9,7,9,11];
const spots=[];
let star;
[...widths,'t','t'].forEach((w,y)=>{
  for(let x=0;x<11;x++){
    const c=document.createElement('i'),d=Math.abs(x-5);
    const isStar=y===0&&d===0,trunk=w==='t'&&d<=1;
    if(isStar||trunk||(w!=='t'&&d<=(w-1)/2)){
      c.className=isStar?'on star':trunk?'on trunk':'on';
      c.style.animationDelay=(13-y)*.11+d*.03+'s';
      if(isStar){star=c;c.style.animationDelay='';}
      else if(!trunk&&(x+y)%2===0){
        c.classList.add((x+y)%4===0?'light':x%2?'red':'blue');
        spots.push(c);
      }
    }
    tree.appendChild(c);
  }
});
spots.reverse();

let shown=0,timer;
function decorate(percent){
  const count=Math.round(spots.length*percent/100);
  spots.forEach((c,i)=>{
    const hung=i<count;
    if(hung!==c.classList.contains('hung')){
      c.style.setProperty('--wait',Math.abs(i-shown)*25+'ms');
      c.classList.toggle('hung',hung);
    }
  });
  shown=count;
  fill.value=percent;
  star.classList.toggle('shine',percent===100);
  status.textContent=percent===100?'Fully decorated':'Decorated '+percent+'%';
}

function play(){
  clearInterval(timer);
  decorate(0);
  let percent=0;
  timer=setTimeout(()=>{
    timer=setInterval(()=>{
      decorate(++percent);
      if(percent===100)clearInterval(timer);
    },50);
  },2200);
}

fill.oninput=()=>{clearTimeout(timer);decorate(+fill.value);};
add.onclick=play;
play();
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{rootMargin:'0px 0px -10% 0px'});
document.querySelectorAll('.r').forEach(s=>io.observe(s));
for(let i=0;i<28;i++){
  const s=document.createElement('b');s.className='snow';
  s.style.left=Math.random()*100+'vw';
  s.style.animationDuration=8+Math.random()*10+'s';
  s.style.animationDelay=-Math.random()*15+'s';
  document.body.appendChild(s);
}
