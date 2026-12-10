"use strict";
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
// Page metadata: content is read from the matching HTML section before any live DOM changes.
const pageMarkup = (anchor, bookClass) => {
  const source = document.getElementById(anchor)?.querySelector(':scope > .leaf-inner');
  if (!source) return '<div class="leaf-inner endpaper-leaf blank-leaf" aria-hidden="true"></div>';
  const copy = source.cloneNode(true);
  if (bookClass) copy.classList.add(bookClass);
  for (const img of $$('img', copy)) img.loading = 'eager';
  // The animated edition originally uses compact markup (no inter-tag whitespace).
  return copy.outerHTML.replace(/>\s+</g, '><');
};
const PAGE_METADATA = [
  {
    "anchor": "about",
    "label": "Profile",
    "aliases": [
      "about-2"
    ]
  },
  {
    "anchor": "profile-details",
    "label": "Career & Skills",
    "aliases": [
      "about-4",
      "skills"
    ]
  },
  {
    "anchor": "works",
    "label": "Contents",
    "aliases": [
      "works-2"
    ]
  },
  {
    "anchor": "graduation",
    "label": "卒業制作",
    "title": "卒業制作",
    "src": "images/02.webp",
    "video": ""
  },
  {
    "anchor": "work-02",
    "label": "卒業制作",
    "title": "卒業制作 展示 01",
    "src": "images/03.webp",
    "video": ""
  },
  {
    "anchor": "work-03",
    "label": "卒業制作",
    "title": "卒業制作 展示 02",
    "src": "images/04.webp",
    "video": ""
  },
  {
    "anchor": "goods",
    "label": "カードケースデコレーション",
    "title": "カードケースデコレーション デザイン",
    "src": "images/05.webp",
    "video": ""
  },
  {
    "anchor": "work-05",
    "label": "カードケースデコレーション",
    "title": "カードケースデコレーション",
    "src": "images/06.webp",
    "video": ""
  },
  {
    "anchor": "plush",
    "label": "キャラクターぬいぐるみ",
    "title": "キャラクターぬいぐるみ 刺繍図案",
    "src": "images/07.webp",
    "video": ""
  },
  {
    "anchor": "work-07",
    "label": "キャラクターぬいぐるみ",
    "title": "キャラクターぬいぐるみ",
    "src": "images/08.webp",
    "video": ""
  },
  {
    "anchor": "costume",
    "label": "ぬいぐるみの衣装",
    "title": "ぬいぐるみの服 01",
    "src": "images/09.webp",
    "video": "",
    "aliases": [
      "work-09",
      "work-10"
    ],
    "members": [
      "images/09.webp",
      "images/10.webp",
      "images/11.webp"
    ]
  },
  {
    "anchor": "brand",
    "label": "ブランド企画",
    "title": "ブランド企画 デザイン画",
    "src": "images/24.webp",
    "video": ""
  },
  {
    "anchor": "work-25",
    "label": "ブランド企画",
    "title": "ブランド企画 絵型 02",
    "src": "images/26.webp",
    "video": ""
  },
  {
    "anchor": "work-26",
    "label": "ブランド企画",
    "title": "ブランド企画 ロゴ刺繍",
    "src": "images/27.webp",
    "video": ""
  },
  {
    "anchor": "work-27",
    "label": "ブランド企画",
    "title": "ブランド企画 展示",
    "src": "images/28.webp",
    "video": ""
  },
  {
    "anchor": "poster",
    "label": "ポスターデザイン",
    "title": "ポスター 01",
    "src": "images/14.webp",
    "video": ""
  },
  {
    "anchor": "work-14",
    "label": "ポスターデザイン",
    "title": "ポスター 02",
    "src": "images/15.webp",
    "video": ""
  },
  {
    "anchor": "editorial",
    "label": "誌面・冊子",
    "title": "雑誌の見開き",
    "src": "images/17.webp",
    "video": ""
  },
  {
    "anchor": "illustration",
    "label": "イラストレーション",
    "title": "イラスト 01",
    "src": "images/19.webp",
    "video": ""
  },
  {
    "anchor": "work-19",
    "label": "イラストレーション",
    "title": "イラスト 02",
    "src": "images/20.webp",
    "video": ""
  },
  {
    "anchor": "work-20",
    "label": "イラストレーション",
    "title": "イラスト 03",
    "src": "images/21.webp",
    "video": ""
  },
  {
    "anchor": "live2d",
    "label": "Live2D",
    "title": "Live2D 習作",
    "src": "images/22.gif",
    "video": ""
  },
  {
    "anchor": "drawing",
    "label": "デッサン",
    "title": "デッサン",
    "src": "images/23.webp",
    "video": "",
    "aliases": [
      "work-22"
    ],
    "bookClass": "centered-art"
  },
  {
    "anchor": "embroidery",
    "label": "日本刺繍",
    "title": "日本刺繍 01",
    "src": "images/12.webp",
    "video": ""
  },
  {
    "anchor": "work-12",
    "label": "日本刺繍",
    "title": "日本刺繍 02",
    "src": "images/13.webp",
    "video": ""
  },
  {
    "anchor": "toile",
    "label": "トワル",
    "title": "トワル 01",
    "src": "images/29.webp",
    "video": ""
  },
  {
    "anchor": "work-29",
    "label": "トワル",
    "title": "トワル 02",
    "src": "images/30.webp",
    "video": ""
  },
  {
    "anchor": "work-30",
    "label": "トワル",
    "title": "トワル 03",
    "src": "images/31.webp",
    "video": ""
  },
  {
    "anchor": "work-31",
    "label": "トワル",
    "title": "トワル 04",
    "src": "images/32.webp",
    "video": ""
  },
  {
    "anchor": "photography",
    "label": "写真・映像",
    "title": "写真 01",
    "src": "images/33.webp",
    "video": ""
  },
  {
    "anchor": "work-33",
    "label": "写真・映像",
    "title": "写真 02",
    "src": "images/34.webp",
    "video": ""
  },
  {
    "anchor": "work-34",
    "label": "写真・映像",
    "title": "写真 03",
    "src": "images/35.webp",
    "video": ""
  },
  {
    "anchor": "work-35",
    "label": "写真・映像",
    "title": "タイムラプス",
    "src": "",
    "video": "images/mov_web.mp4"
  },
  {
    "anchor": "workshop",
    "label": "ワークショップ",
    "title": "町内会 ワークショップ 01",
    "src": "images/36.webp",
    "video": ""
  },
  {
    "anchor": "work-37",
    "label": "ワークショップ",
    "title": "町内会 ワークショップ 02",
    "src": "images/37.webp",
    "video": ""
  },
  {
    "anchor": "contact",
    "label": "Afterword"
  },
  {
    "anchor": "colophon",
    "label": "Colophon"
  },
  {
    "anchor": "back-inside",
    "label": "奥付"
  }
];
const PAGES = PAGE_METADATA.map(({bookClass, ...p}) => ({...p, html: pageMarkup(p.anchor, bookClass)}));
// The static and animated bindings share the exact same SVG artwork.
const bindingMarkup = id => document.getElementById(id).querySelector('.bound-cover').outerHTML.replace(/>\s+</g, '><');
const FRONT = bindingMarkup('cover');
const REAR = bindingMarkup('ending');
const root=document.documentElement, track=$('#book-track'), pos=$('#book-position'), leaf=$('#turn-leaf'), lf=$('#left-live'), rf=$('#right-live'), tf=$('#turn-front'), tb=$('#turn-back'), ls=$('#left-stack'), rs=$('#right-stack');
const motion=$('#motion'), toc=$('#contents'), activationVeil=$('#activation-veil');
const STORAGE_KEY='portfolio-motion-enabled';
function primeActivationVeil(){if(!activationVeil||activationVeil.dataset.ready)return;const source=$('#return-veil');if(source){activationVeil.innerHTML=source.innerHTML;activationVeil.dataset.ready='1';}}
const clamp=x=>Math.max(0,Math.min(1,x));
let enabled=true,mobile=false,layout=[],reading=0,lastLogical=0,busy=false,epoch=0,lastKey='',videoPoster='',posterPromise=null,videoRatio=16/9;
try{const saved=localStorage.getItem(STORAGE_KEY);if(saved==='0'||saved==='1')enabled=saved==='1';}catch(_){}
const cache=new Map(), failed=new Set(), dimensions=new Map();
const urlCache = new WeakMap();
function pageUrls(p) {
  if (!urlCache.has(p)) {
    const t = document.createElement('template');
    t.innerHTML = p.html;
    urlCache.set(p, $$('img[src]', t.content).map(i => i.getAttribute('src')));
  }
  return urlCache.get(p);
}
let urls = PAGES.map(pageUrls);
let numbered = [];
let pageNumbers = new Map();
function refreshPageNumbers() {
  numbered = PAGES.map((p,i) => ({p,i})).filter(({p}) => !p.pad && p.anchor !== 'back-inside');
  pageNumbers = new Map(numbered.map(({i},n) => [i,n+1]));
}
refreshPageNumbers();
// GIF loop counts are stored in the GIF binary, not in HTML/CSS.
// Normalize the same-origin animation to an infinite-loop Blob, without changing its frames.
const gifLoopJobs=new Map();
function infiniteGifBytes(input){
  const b=input instanceof Uint8Array?input:new Uint8Array(input);
  if(b.length<14||String.fromCharCode(...b.subarray(0,3))!=='GIF')throw Error('Invalid GIF');
  const headerEnd=13+((b[10]&128)?3*(2**((b[10]&7)+1)):0);
  if(headerEnd>=b.length)throw Error('Invalid GIF table');
  const extension=Uint8Array.of(0x21,0xff,0x0b,78,69,84,83,67,65,80,69,50,46,48,3,1,0,0,0);
  function subblocks(pos){while(pos<b.length){const count=b[pos++];if(count===0)return pos;pos+=count;}throw Error('Invalid GIF blocks');}
  let p=headerEnd,start=headerEnd;const head=b.slice(0,headerEnd);head.set([71,73,70,56,57,97]);const chunks=[head,extension];
  while(p<b.length){
    const marker=b[p];
    if(marker===0x3b){chunks.push(b.subarray(start));return new Blob(chunks,{type:'image/gif'});}
    if(marker===0x21){
      const end=subblocks(p+2);
      const app=b[p+1]===0xff&&b[p+2]===11?String.fromCharCode(...b.subarray(p+3,p+14)):'';
      if(app==='NETSCAPE2.0'||app==='ANIMEXTS1.0'){chunks.push(b.subarray(start,p));start=end;}
      p=end;
    }else if(marker===0x2c){
      if(p+10>=b.length)throw Error('Invalid GIF image');
      const packed=b[p+9];p+=10+((packed&128)?3*(2**((packed&7)+1)):0);
      p=subblocks(p+1);
    }else throw Error('Invalid GIF marker');
  }
  throw Error('Missing GIF trailer');
}
function loopingGif(src){
  if(!gifLoopJobs.has(src))gifLoopJobs.set(src,fetch(src).then(r=>{if(!r.ok)throw Error('GIF download failed');return r.arrayBuffer();}).then(b=>URL.createObjectURL(infiniteGifBytes(b))).catch(()=>src));
  return gifLoopJobs.get(src);
}
function applyGifLoops(el=document){
  for(const img of $$('img[src]:not([data-loop-checked])',el)){
    const src=img.getAttribute('src');if(!/\.gif(?:[?#]|$)/i.test(src)||img.dataset.loopChecked)continue;
    img.dataset.loopChecked='1';
    loopingGif(src).then(url=>{if(url!==src&&img.isConnected&&img.getAttribute('src')===src)img.src=url;});
  }
}
function loadImage(src,priority='auto'){
  let item=cache.get(src);if(item){if(priority==='high')item.img.fetchPriority='high';return item.promise;}
  const img=new Image();img.decoding='async';img.fetchPriority=priority;
  let resolve;const promise=new Promise(r=>resolve=r);item={img,promise,done:false};cache.set(src,item);
  let timer=setTimeout(()=>finish(false),12000);
  function finish(ok){if(item.done)return;item.done=true;clearTimeout(timer);if(!ok)failed.add(src);else {failed.delete(src);dimensions.set(src,{w:img.naturalWidth,h:img.naturalHeight});}resolve(ok);}
  img.onload=async()=>{try{await img.decode();}catch(_){}finish(img.naturalWidth>0);};img.onerror=()=>finish(false);img.src=src;
  if(img.complete&&img.naturalWidth)img.decode().catch(()=>{}).then(()=>finish(true));
  return promise;
}
function getPoster(){if(posterPromise)return posterPromise;posterPromise=new Promise(resolve=>{
  const src=PAGES.find(p=>p.video)?.video;if(!src){resolve(false);return;}
  const probe=document.createElement('video');probe.muted=true;probe.playsInline=true;probe.setAttribute('playsinline','');probe.setAttribute('webkit-playsinline','');probe.preload='auto';let done=false;
  const timer=setTimeout(()=>finish(false),12000);function finish(ok){if(done)return;done=true;clearTimeout(timer);probe.removeAttribute('src');probe.load();resolve(ok);}
  function capture(){if(done||probe.seeking||probe.readyState<2||!probe.videoWidth||Math.abs(probe.currentTime-Math.min(5,Math.max(0,probe.duration-.1)))>.2)return;try{const c=document.createElement('canvas'),scale=Math.min(1,960/probe.videoWidth);c.width=Math.round(probe.videoWidth*scale);c.height=Math.round(probe.videoHeight*scale);c.getContext('2d').drawImage(probe,0,0,c.width,c.height);videoPoster=c.toDataURL('image/jpeg',.9);applyPoster(document);finish(true);}catch(_){finish(false);}}
  probe.addEventListener('loadedmetadata',()=>{if(probe.videoWidth&&probe.videoHeight){videoRatio=probe.videoWidth/probe.videoHeight;fitVideos();}probe.currentTime=Math.min(5,Math.max(0,probe.duration-.1));});['seeked','loadeddata','canplay'].forEach(e=>probe.addEventListener(e,capture));probe.addEventListener('error',()=>finish(false),{once:true});probe.src=src;probe.load();
});return posterPromise;}
function visibleIndices(s){return s>0&&s<=layout.length?layout[s-1].filter(i=>i>=0):[];}
async function ensure(s){const ids=visibleIndices(s), tasks=[];if(mobile&&s>1&&s<=layout.length)ids.push(...visibleIndices(s-1));for(const i of ids){for(const src of urls[i])tasks.push(loadImage(src,'high'));if(PAGES[i]?.video)tasks.push(getPoster());}await Promise.all(tasks);}
// A rolling neighborhood: prioritize the next several leaves, rather than downloading all full-resolution images at once.
let prefetchVersion=0;
function warm(s){const ver=++prefetchVersion;let ids=[...visibleIndices(s),...visibleIndices(s+1),...visibleIndices(s+2),...visibleIndices(s+3),...visibleIndices(s+4),...visibleIndices(s+5),...visibleIndices(s-1)];if(s<5)ids.push(6,7,8,9,10,11,12);ids=[...new Set(ids)];let tasks=[];for(const i of ids){for(const src of urls[i]||[])if(!cache.has(src))tasks.push(()=>loadImage(src,'auto'));if(PAGES[i]?.video&&!posterPromise)tasks.push(getPoster);}
 let cursor=0;async function worker(){while(ver===prefetchVersion&&cursor<tasks.length){await tasks[cursor++]();}}for(let j=0;j<3;j++)worker();
 const keep=new Set(ids.flatMap(i=>urls[i]||[]));if(cache.size>20)for(const [key,item] of cache){if(cache.size<=20)break;if(item.done&&!keep.has(key))cache.delete(key);}
}
function applyPoster(el=document){if(videoPoster)$$('video',el).forEach(v=>{if(!v.poster)v.poster=videoPoster;});}
function fitVideos(el=document){
 for(const v of $$('video',el)){
  if(v.closest('.turn-leaf')){v.controls=false;v.preload='none';continue;}
  if(!v._inlinePlayer){
   v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.setAttribute('controlslist','nofullscreen nodownload noremoteplayback');v.disablePictureInPicture=true;v.disableRemotePlayback=true;v.controls=false;
   const f=v.parentElement, player=document.createElement('div');player.className='inline-player';f.insertBefore(player,v);
   const viewport=document.createElement('div');viewport.className='inline-video-viewport';player.append(viewport);viewport.append(v);
   const hit=document.createElement('button');hit.type='button';hit.className='video-hit';hit.setAttribute('aria-label','動画を再生');hit.innerHTML='<span aria-hidden="true">▶</span>';viewport.append(hit);
   v.removeAttribute('controls');v.setAttribute('x-webkit-airplay','deny');
   const bar=document.createElement('div');bar.className='inline-video-controls video-overlay-controls';bar.innerHTML='<input type="range" class="video-seek" aria-label="再生位置" min="0" max="1000" value="0" step="1">';viewport.append(bar);
   const seek=$('.video-seek',bar);
   const update=()=>{hit.setAttribute('aria-label',v.paused?'動画を再生':'動画を一時停止');hit.classList.toggle('is-playing',!v.paused);player.classList.toggle('is-playing',!v.paused);const d=v.duration;seek.disabled=!Number.isFinite(d)||d<=0;if(!seek.disabled)seek.value=String(Math.round(v.currentTime/d*1000));};
   const play=()=>{if(v.paused){v.controls=false;v.removeAttribute('controls');v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');try{if(v.webkitPresentationMode&&v.webkitPresentationMode!=='inline'&&v.webkitSetPresentationMode&&(!v.webkitSupportsPresentationMode||v.webkitSupportsPresentationMode('inline')))v.webkitSetPresentationMode('inline');}catch(_){}if(v.ended)v.currentTime=0;const result=v.play();if(result)result.catch(update);}else v.pause();};
   hit.addEventListener('click',play);
   let fullscreenForced=false;
   v.addEventListener('webkitbeginfullscreen',()=>{if(fullscreenForced)return;fullscreenForced=true;try{if(v.webkitExitFullscreen)v.webkitExitFullscreen();else if(v.webkitSetPresentationMode)v.webkitSetPresentationMode('inline');}catch(_){};});
   seek.addEventListener('input',()=>{if(Number.isFinite(v.duration))v.currentTime=v.duration*Number(seek.value)/1000;});
   ['loadedmetadata','durationchange','timeupdate','play','pause','ended','seeked','error'].forEach(type=>v.addEventListener(type,update));update();
   v._inlinePlayer=player;
  }
  const player=v._inlinePlayer,f=player.parentElement;
  const resize=()=>{if(!v.isConnected)return;const r=v.videoWidth&&v.videoHeight?v.videoWidth/v.videoHeight:videoRatio;
   if(v.closest('.manuscript')){player.style.width='';v.style.width='100%';v.style.height='auto';return;}
   const w=f.clientWidth,h=f.clientHeight;if(!w||!h)return;const width=Math.min(w,Math.max(1,h-36)*r);player.style.width=width+'px';v.style.width=width+'px';v.style.height=width/r+'px';};
  if(!v._videoFit){v._videoFit=true;v.addEventListener('loadedmetadata',resize);v.addEventListener('loadeddata',resize);}resize();
 }
}
function fitArt(el=document){
 for(const img of $$('.gallery-leaf .leaf-image > img',el)){
  if(img.closest('.manuscript'))continue;
  const fit=()=>{if(!img.isConnected||!img.naturalWidth||!img.naturalHeight)return;const f=img.parentElement,w=f.clientWidth-8,h=f.clientHeight-8;if(w<=0||h<=0)return;const scale=Math.min(w/img.naturalWidth,h/img.naturalHeight);img.style.width=(img.naturalWidth*scale).toFixed(2)+'px';img.style.height=(img.naturalHeight*scale).toFixed(2)+'px';};
  if(!img._artFit){img._artFit=true;img.addEventListener('load',fit);}
  fit();
 }
}
let mediaResizeFrame=0;
window.addEventListener('resize',()=>{if(!mediaResizeFrame)mediaResizeFrame=requestAnimationFrame(()=>{mediaResizeFrame=0;fitVideos();fitArt(document);});},{passive:true});
function numberedPages(){return numbered;}
function pageHTML(i){if(i===-2)return '<div class="leaf-inner blank-leaf" aria-hidden="true"></div>';if(i<0||!PAGES[i])return '';const number=pageNumbers.get(i)||0;return PAGES[i].html+(number?`<span class="page-num">${String(number).padStart(2,'0')}</span>`:'');}
function put(el,key,markup){if(el.dataset.key===String(key)&&el._pageMarkup===markup)return;el.dataset.key=String(key);el._pageMarkup=markup;el.innerHTML=markup;if(el.classList.contains('turn-side'))el.classList.toggle('cover-face',!!el.querySelector('.bound-cover'));for(const img of $$('img[src]',el)){const src=img.getAttribute('src');img.loading='eager';img.fetchPriority='high';if(failed.has(src)){const note=document.createElement('div');note.className='media-error';note.textContent='画像を読み込めませんでした';img.replaceWith(note);}else{img.addEventListener('error',()=>{const note=document.createElement('div');note.className='media-error';note.textContent='画像を読み込めませんでした';img.replaceWith(note);},{once:true});}}applyGifLoops(el);applyPoster(el);fitPairs(el);fitVideos(el);fitArt(el);requestAnimationFrame(()=>{fitArt(el);fitVideos(el);});}
function render(mode='rest',idx=reading,p=0){if(!enabled)return;const n=layout.length;let pair=layout[Math.max(0,Math.min(n-1,idx-1))],next=layout[Math.min(n-1,idx)],a=pair[0],b=pair[1],front='',back='',fkey='',bkey='',shift=mobile?-25:0;
 if(mode==='rest'&&idx===0){mode='open';p=0;}else if(mode==='rest'&&idx===n+1){mode='close';p=1;pair=layout[n-1];a=pair[0];b=pair[1];}
 // Keep the preceding logical leaf on the left in portrait reading mode.
 // The layout array still contains just the active numbered page, not the visible sliver.
 if(mobile&&(mode==='rest'||mode==='turn'))a=idx>1?layout[idx-2][1]:-2;
 if(mode==='open'){pair=layout[0];a=mobile?-2:-1;b=pair[1];front=FRONT;back=pageHTML(mobile?-2:pair[0]);fkey='cover';bkey='inside-front';shift=mobile?-25:-25*(1-p);}
 if(mode==='turn'){b=next[1];front=pageHTML(pair[1]);const reverse=mobile?pair[1]:next[0];back=pageHTML(reverse);fkey='page'+pair[1];bkey='page'+reverse;}
 if(mode==='close'){pair=layout[n-1];a=mobile?(layout[n-2]?.[1]??-2):pair[0];b=-1;front=pageHTML(pair[1]);back=REAR;fkey='inside-back';bkey='rear';shift=mobile?-25+50*p:25*p;}
 const key=mode+':'+idx;if(key!==lastKey){lastKey=key;put(lf,a,pageHTML(a));put(rf,b,pageHTML(b));put(tf,fkey,front);put(tb,bkey,back);for(const v of $$('video',leaf)){v.controls=false;v.preload='none';v.pause();}if(mode!=='rest')for(const v of [...$$('video',lf),...$$('video',rf)])v.pause();ls.style.visibility=a===-1?'hidden':'visible';rs.style.visibility=b<0?'hidden':'visible';leaf.style.visibility=mode==='rest'?'hidden':'visible';rf.inert=mode!=='rest';lf.inert=mobile||mode!=='rest';if(mobile)for(const v of $$('video',lf))v.pause();}
 // No turned paper exists behind the front binding while it is opening or closing.
 ls.style.visibility=mode==='open'||a===-1?'hidden':'visible';
 // Transfer the paper block continuously from right to left, including reverse turns.
 // A thin binding remains on either side even when that side has no unread leaves.
 const firstShare=mobile?0:.5/Math.max(1,n);
 const shareAt=i=>clamp((i-1)/Math.max(1,n)+firstShare);
 const readShare=mode==='open'?firstShare*p:mode==='close'?shareAt(n)+(1-shareAt(n))*p:mode==='turn'?shareAt(idx)+(shareAt(idx+1)-shareAt(idx))*p:shareAt(idx);
 ls.style.setProperty('--paper-depth',readShare.toFixed(5));
 rs.style.setProperty('--paper-depth',(1-readShare).toFixed(5));
 pos.style.transform=`translate3d(${shift}%,0,0)`;const flex=mode==='turn'?Math.sin(Math.PI*p):0;
 leaf.style.transform=`rotateY(${-180*p}deg) translateZ(${(flex*5).toFixed(2)}px) scaleX(${(1-.035*flex).toFixed(4)})`;
 leaf.style.setProperty('--paper-billow',flex.toFixed(4));
   $('#reread').hidden=mode==='open'&&p===0;
  $('#reading-caption').hidden=false;
  updateBookArrows(mode,idx,p,n);
  track.dataset.phase=mode;track.dataset.progress=p.toFixed(4);track.dataset.page=String(idx);track.dataset.logical=String(pair[1]);
 const numberButton=$('#reading-number');
 if(mode==='rest'){
  const pages=numberedPages(), shown=pages.map((x,i)=>({...x,number:i+1})).filter(x=>pair.includes(x.i));
  lastLogical=shown.length?shown[shown.length-1].i:pair[1];$('#reading-caption').textContent=PAGES[lastLogical].label;
  numberButton.hidden=!shown.length;numberButton.disabled=false;
  if(shown.length){const first=shown[0].number,last=shown[shown.length-1].number;numberButton.textContent=`${first===last?first:first+'–'+last} / ${pages.length}`;numberButton.setAttribute('aria-label',`頁 ${numberButton.textContent}、ページバーを開く`);syncPagePicker(shown);}
 }else{
  numberButton.disabled=true;
  if((mode==='open'&&p===0)||(mode==='close'&&p===1)){numberButton.hidden=true;numberButton.textContent='';closePagePicker();}
  if(mode==='open'&&p===0)$('#reading-caption').textContent='スクロールして本をひらく ↓';
  else if(mode==='close'&&p===1)$('#reading-caption').textContent='読了　— また、次の頁で。';
 }
}
function pageIndex(anchor){return PAGES.findIndex(p=>p.anchor===anchor||p.aliases?.includes(anchor));}
function buildLayout(){
 const pad=PAGES.findIndex(p=>p.pad);if(pad>=0)PAGES.splice(pad,1);
 if(PAGES.length%2)PAGES.splice(PAGES.length-1,0,{anchor:'binding-blank',label:'奥付',pad:true,html:'<div class="leaf-inner endpaper-leaf blank-leaf" aria-hidden="true"></div>'});
 urls=PAGES.map(pageUrls);
 refreshPageNumbers();
 layout=mobile?PAGES.flatMap((p,i)=>p.pad||p.anchor==='back-inside'?[]:[[-1,i]]):Array.from({length:PAGES.length/2},(_,i)=>[i*2,i*2+1]);
}
// Preserve the original chapter order. Pair only consecutive landscape stills in the same chapter.
const originalPages=PAGES.slice(), resolvedChapters=new Set(), chapterLoads=new Map();
function pairable(p){return !!p?.src&&!p.video&&!p.members&&!p.src.toLowerCase().endsWith('.gif');}
const chapterGroups = new Map();
for (const p of originalPages) {
  if (!pairable(p)) continue;
  if (!chapterGroups.has(p.label)) chapterGroups.set(p.label, []);
  chapterGroups.get(p.label).push(p);
}
function chapterCandidates(label){return chapterGroups.get(label)||[];}
function wide(src){const d=dimensions.get(src);return !!d&&d.w>d.h;}
function chapterNeedsResolution(label){return !resolvedChapters.has(label)&&chapterCandidates(label).length>1;}
function planChapter(label){
 if(chapterLoads.has(label))return chapterLoads.get(label);
 const group=chapterCandidates(label);
 const task=Promise.all(group.map(p=>loadImage(p.src,'high'))).then(()=>{
  const pairs=[];for(let i=0;i+1<group.length;i++){
   const a=group[i],b=group[i+1];if(originalPages.indexOf(b)===originalPages.indexOf(a)+1&&wide(a.src)&&wide(b.src)){pairs.push([a,b]);i++;}
  }return pairs;
 });chapterLoads.set(label,task);return task;
}
function mergeStaticPair(a,b){
 const first=document.getElementById(a.anchor),second=document.getElementById(b.anchor);
 const g=first?.querySelector('.gallery-leaf'),f=second?.querySelector('.leaf-image');if(!g||!f)return;
 g.classList.add('paired-leaf');g.classList.remove('centered-art');g.append(f);
 // Preserve direct links to the second image without an empty duplicate page.
 for(const alias of second.querySelectorAll('.alias-anchor'))first.insertBefore(alias,g);
 const mark=document.createElement('span');mark.className='alias-anchor';mark.id=b.anchor;first.insertBefore(mark,g);second.remove();
}
function applyChapter(label,pairs){
 if(resolvedChapters.has(label))return false;resolvedChapters.add(label);let changed=false;
 const fig=p=>{const t=document.createElement('template');t.innerHTML=p.html;return t.content.querySelector('figure').outerHTML;};
 for(const [a,b] of pairs){const i=PAGES.indexOf(a);if(i<0||PAGES[i+1]!==b)continue;
  const aliases=[...(a.aliases||[]),b.anchor,...(b.aliases||[])];
  PAGES.splice(i,2,{...a,aliases,members:[a.src,b.src],html:`<div class="leaf-inner gallery-leaf paired-leaf">${fig(a)}${fig(b)}</div>`});mergeStaticPair(a,b);changed=true;
 }
 if(changed)buildLayout();return changed;
}
function spreadFor(anchor){return anchor==='cover'?0:anchor==='ending'?layout.length+1:layout.findIndex(p=>p.includes(pageIndex(anchor)))+1;}
function readingAnchor(){return reading===0?'cover':reading===layout.length+1?'ending':PAGES[lastLogical]?.anchor||'about';}
async function resolveSpread(getSpread,token){
 // Recalculate after each merge, since a neighbouring leaf may now be visible.
 for(let tries=0;tries<originalPages.length;tries++){
  if(token!==epoch||!enabled)return false;
  const s=getSpread(),labels=[...new Set(visibleIndices(s).map(i=>PAGES[i]?.label).filter(chapterNeedsResolution))];
  if(!labels.length)return true;
  const plans=await Promise.all(labels.map(planChapter));if(token!==epoch||!enabled)return false;
  labels.forEach((label,i)=>applyChapter(label,plans[i]));
 }return true;
}
// The scrolling edition uses the same pairs when the reader approaches a chapter.
const staticPairObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 if(enabled||switchingMode)return;
 for(const entry of entries){if(!entry.isIntersecting)continue;
  const label=originalPages.find(p=>p.anchor===entry.target.id)?.label;
  if(!label||!chapterNeedsResolution(label))continue;
  const token=epoch;planChapter(label).then(pairs=>{if(enabled||switchingMode||token!==epoch)return;applyChapter(label,pairs);});
 }
},{rootMargin:'800px 0px'}):null;
function observeStaticPairs(){if(!staticPairObserver)return;staticPairObserver.disconnect();if(enabled)return;for(const p of originalPages){if(!chapterNeedsResolution(p.label))continue;const node=document.getElementById(p.anchor);if(node?.classList.contains('static-leaf'))staticPairObserver.observe(node);}}
const singlePage=()=>matchMedia('(max-width:700px) and (orientation:portrait)').matches;
const bookWindow=$('.book-window');
function fitBookMaster(){
 if(!enabled)return;
 const w=bookWindow.clientWidth,h=bookWindow.clientHeight;
 if(!w||!h)return;
 const s=Math.max(.08,Math.min((w-(w<480?70:94))/(mobile?360:720),(h-22)/540,1.8));
 bookWindow.style.setProperty('--book-scale',String(s));
  bookWindow.style.setProperty('--reader-half',`${s*(mobile?180:360)}px`);
  bookWindow.style.setProperty('--cover-half',`${s*180}px`);
}
if('ResizeObserver' in window)new ResizeObserver(fitBookMaster).observe(bookWindow);
window.addEventListener('resize',fitBookMaster,{passive:true});

const bookPrev = $('#book-prev'), bookNext = $('#book-next');
let lastArrowState = '';
function updateBookArrows(mode,idx,p,n){
  const atStart=mode==='open'&&p===0;
  const atEnd=mode==='close'&&p===1;
  const turning=mode!=='rest'&&!atStart&&!atEnd;
  const state = `${atStart}:${atEnd}:${turning}`;
  if (state === lastArrowState) return;
  lastArrowState = state;
  bookPrev.disabled=atStart||turning;
  bookNext.disabled=atEnd||turning;
  bookWindow.classList.toggle('cover-view',atStart||atEnd);
}
function setup(restore=false){if(!enabled)return;const old=PAGES[lastLogical]?.anchor,wasClosed=reading===layout.length+1&&layout.length>0;mobile=singlePage();fitBookMaster();buildLayout();if(restore&&reading>0){reading=wasClosed?layout.length+1:Math.max(1,layout.findIndex(p=>p.includes(pageIndex(old)))+1);}lastKey='';render('rest',reading);warm(reading);}
function fitPairs(el=document){for(const group of $$('.paired-leaf',el)){const images=$$('img',group);if(images.length!==2)continue;const fit=()=>{if(!images.every(i=>i.naturalWidth&&i.naturalHeight))return;const ratios=images.map(i=>i.naturalWidth/i.naturalHeight);group.classList.toggle('side-by-side',ratios.every(r=>r<.95));};if(!group._pairFit){group._pairFit=true;for(const img of images)img.addEventListener('load',fit,{once:true});}fit();}}
function animateTurn(from,to,token,duration=720,rewinding=false){return new Promise(resolve=>{let mode,idx,backward=to<from,low=Math.min(from,to);if(low===0){mode='open';idx=1;}else if(low===layout.length){mode='close';idx=layout.length;}else{mode='turn';idx=low;}let started=performance.now();function frame(now){if(token!==epoch||!enabled){resolve(false);return;}const t=clamp((now-started)/duration),p=rewinding&&mode==='turn'?t+.07*Math.sin(2*Math.PI*t):t*t*t*(t*(t*6-15)+10);render(mode,idx,backward?1-p:p);if(t<1)requestAnimationFrame(frame);else resolve(true);}requestAnimationFrame(frame);});}
async function stepBy(dir){
 if(!enabled||busy||switchingMode||toc.open)return;closePagePicker();
 const anchor=readingAnchor(), next=()=>Math.max(0,Math.min(layout.length+1,spreadFor(anchor)+dir));
 if(next()===reading)return;busy=true;const token=++epoch;
 const timer=setTimeout(()=>{if(token===epoch)$('#reading-caption').textContent='次の頁を読み込んでいます…';},160);
 if(!await resolveSpread(next,token)){clearTimeout(timer);return;}
 const from=spreadFor(anchor),target=next();if(token!==epoch||!enabled){clearTimeout(timer);return;}
 if(from===target){clearTimeout(timer);busy=false;return;}
 await Promise.all([ensure(target),ensure(from)]);clearTimeout(timer);if(token!==epoch||!enabled)return;
 reading=from;lastKey='';render('rest',from);
 if(!await animateTurn(from,target,token)||token!==epoch)return;
 reading=target;lastKey='';render('rest',reading);busy=false;warm(reading);
}
// A single celestial dissolve, not a chain of costly 3D page renders.
let returnRun=null;
function clearReturnVeil(){
 const run=returnRun;if(!run)return;returnRun=null;
 for(const anim of run.animations)anim.cancel();
 const veil=$('#return-veil');veil.hidden=true;veil.style.opacity='0';
 track.classList.remove('is-returning');
}

function clearActivationVeil(){const run=activationVeil&&activationVeil._run;if(!run)return;activationVeil._run=null;for(const anim of run.animations)anim.cancel();activationVeil.hidden=true;activationVeil.style.opacity='0';}
async function playActivationSpell(swap){
 if(!activationVeil){if(typeof swap==='function')await swap();return;}
 primeActivationVeil();clearActivationVeil();
 const sigil=$('.return-sigil',activationVeil);
 const run={animations:[]};activationVeil._run=run;
 const animate=(el,frames,opts)=>{if(!el||typeof el.animate!=='function'){return {finished:Promise.resolve(),cancel(){}};}const anim=el.animate(frames,opts);run.animations.push(anim);return anim;};
 activationVeil.hidden=false;activationVeil.style.opacity='0';
 const total=850,fadeIn=130,holdDuration=430,fadeOut=290;
 animate(sigil,[{opacity:.58,transform:'scale(.94)',offset:0},{opacity:1,transform:'scale(.96)',offset:.10},{opacity:1,transform:'scale(1.03)',offset:1}],{duration:total,easing:'linear',fill:'both'});
 for(const [selector,angle] of [['.sigil-outer',105],['.sigil-inner',-130],['.sigil-star',155]])animate($(selector,activationVeil),[{transform:'rotate(0deg)'},{transform:`rotate(${angle}deg)`}],{duration:total,easing:'linear',fill:'both'});
 const appear=animate(activationVeil,[{opacity:0},{opacity:1}],{duration:fadeIn,easing:'cubic-bezier(.35,0,.25,1)',fill:'forwards'});
 await appear.finished;activationVeil.style.opacity='1';appear.cancel();
 if(typeof swap==='function')await swap();
 const holdAnim=animate(activationVeil,[{opacity:1},{opacity:1}],{duration:holdDuration,fill:'forwards'});
 await holdAnim.finished;
 animate(sigil,[{opacity:1},{opacity:0}],{duration:fadeOut,easing:'ease-out',fill:'forwards'});
 const vanish=animate(activationVeil,[{opacity:1},{opacity:0}],{duration:fadeOut,easing:'cubic-bezier(.3,0,.2,1)',fill:'forwards'});
 await vanish.finished;clearActivationVeil();
}
async function rewindBook(){
 if(!enabled||busy||reading===0||switchingMode)return;
  closePagePicker();
 busy=true;const token=++epoch;++prefetchVersion;
 const veil=$('#return-veil'),sigil=$('.return-sigil',veil),button=$('#reread'),caption=$('#reading-caption');
 const run={animations:[]};returnRun=run;
 const active=()=>token===epoch&&enabled&&returnRun===run;
 const animate=(el,frames,opts)=>{const anim=el.animate(frames,opts);run.animations.push(anim);return anim;};
 try{
  button.hidden=true;caption.hidden=false;caption.textContent='最初の頁へ…';
  track.classList.add('is-returning');veil.hidden=false;veil.style.opacity='0';
  if(typeof veil.animate!=='function'){reading=0;lastKey='';render('rest',0);return;}
  // Animate only opacity and transform on independently composited layers.
  const total=2500,fadeIn=220,holdDuration=1680,fadeOut=600;
  animate(sigil,[{opacity:.58,transform:'scale(.94)',offset:0},{opacity:1,transform:'scale(.96)',offset:.10},{opacity:1,transform:'scale(1.03)',offset:1}],{duration:total,easing:'linear',fill:'both'});
  for(const [selector,angle] of [['.sigil-outer',105],['.sigil-inner',-130],['.sigil-star',155]]){
   animate($(selector,veil),[{transform:'rotate(0deg)'},{transform:`rotate(${angle}deg)`}],{duration:total,easing:'linear',fill:'both'});
  }
  const appear=animate(veil,[{opacity:0},{opacity:1}],{duration:fadeIn,easing:'cubic-bezier(.35,0,.25,1)',fill:'forwards'});
  await appear.finished;if(!active())return;
  veil.style.opacity='1';appear.cancel();
  // Swap only once, while the book is completely concealed.
  reading=0;lastKey='';render('rest',0);
  if(location.hash)history.replaceState(null,'',location.pathname+location.search);
  const holdAnim=animate(veil,[{opacity:1},{opacity:1}],{duration:holdDuration,fill:'forwards'});
  await holdAnim.finished;if(!active())return;
  animate(sigil,[{opacity:1},{opacity:0}],{duration:fadeOut,easing:'ease-out',fill:'forwards'});
  const vanish=animate(veil,[{opacity:1},{opacity:0}],{duration:fadeOut,easing:'cubic-bezier(.3,0,.2,1)',fill:'forwards'});
  await vanish.finished;
 }catch(err){if(active()&&reading!==0){reading=0;lastKey='';render('rest',0);}}
 finally{if(returnRun===run){clearReturnVeil();if(token===epoch&&enabled){busy=false;warm(0);}}}
}
async function jumpTo(anchor){
 clearReturnVeil();if(!enabled){document.getElementById(anchor)?.scrollIntoView({block:'start'});return;}
 const token=++epoch;busy=true;$('#reading-caption').textContent='頁を準備しています…';
 if(!await resolveSpread(()=>spreadFor(anchor),token))return;
 const dest=spreadFor(anchor);await ensure(dest);if(token!==epoch||!enabled)return;
 reading=dest;lastKey='';render('rest',reading);busy=false;warm(reading);
}
let switchingMode=false;
function staticAnchor(){
 const y=parseFloat(getComputedStyle(root).getPropertyValue('--header'))||58;
 const els=$$('.manuscript [id]').filter(el=>el.id==='cover'||el.id==='ending'||PAGES.some(p=>p.anchor===el.id));
 const target=els.find(el=>el.getBoundingClientRect().bottom>y+10);
 return target?.id||'cover';
}
async function toggle(on,restore=false){for(const v of $$('video'))v.pause();
 if(switchingMode)return;
 cancelCoverScroll();closePagePicker();clearReturnVeil();clearActivationVeil();
  if(!on&&root.classList.contains('reader-fullscreen'))await exitReaderFullscreen();
 const anchor=!enabled&&restore?staticAnchor():reading===0?'cover':reading===layout.length+1?'ending':PAGES[lastLogical]?.anchor||'about';
 ++epoch;busy=false;
 const apply=async()=>{
  enabled=on;try{localStorage.setItem(STORAGE_KEY,on?'1':'0');}catch(_){}
  root.classList.toggle('motion-off',!on);motion.setAttribute('aria-pressed',String(on));$('span',motion).textContent=on?'ON':'OFF';
  if(on){scrollTo(0,0);reading=0;setup();if(restore)await jumpTo(anchor);}
  else if(restore){await new Promise(requestAnimationFrame);document.getElementById(anchor)?.scrollIntoView({block:'start'});}
 };
 if(enabled!==on&&restore){
  switchingMode=true;motion.disabled=true;
  try{await playActivationSpell(apply);}catch(err){if(enabled!==on)await apply();}
  finally{clearActivationVeil();switchingMode=false;motion.disabled=false;}
 }else await apply();
 observeStaticPairs();
}
// The slider follows the real numbered leaves even when adjacent images are compacted.
const picker=$('#page-picker'), range=$('#page-range'), pageNumber=$('#reading-number');
function adjacentNumbered(dir){const entries=numberedPages();for(let s=reading+dir;s>=1&&s<=layout.length;s+=dir){const entry=entries.find(x=>layout[s-1].includes(x.i));if(entry)return entry;}return null;}
function updatePickerArrows(){for(const [id,dir] of [['#page-prev',-1],['#page-next',1]])$(id).disabled=!adjacentNumbered(dir);}
function updatePagePreview(){updatePickerArrows();const pages=numberedPages(),i=Math.max(0,Math.min(pages.length-1,Number(range.value)-1)),entry=pages[i];if(!entry)return;const label=`${String(i+1).padStart(2,'0')} / ${pages.length}　${entry.p.label}`;$('#page-picker-preview').textContent=label;range.setAttribute('aria-valuetext',label);}
function syncPagePicker(shown){const pages=numberedPages(),current=Number(range.value);range.max=String(pages.length);$('#page-picker-last').textContent=String(pages.length).padStart(2,'0');if(!shown.some(x=>x.number===current))range.value=String(shown[0].number);updatePagePreview();}
function closePagePicker(){picker.hidden=true;pageNumber.setAttribute('aria-expanded','false');}
pageNumber.addEventListener('click',()=>{if(!enabled||busy||pageNumber.hidden)return;if(!picker.hidden){closePagePicker();return;}picker.hidden=false;pageNumber.setAttribute('aria-expanded','true');updatePagePreview();});
$('#page-picker-close').addEventListener('click',()=>{closePagePicker();pageNumber.focus({preventScroll:true});});
for(const [id,dir] of [['#page-prev',-1],['#page-next',1]])$(id).addEventListener('click',()=>{if(!enabled||busy)return;const entry=adjacentNumbered(dir);if(entry){range.value=String(numberedPages().findIndex(x=>x.i===entry.i)+1);jumpTo(entry.p.anchor);}});
range.addEventListener('input',updatePagePreview);
range.addEventListener('change',()=>{const entry=numberedPages()[Number(range.value)-1];if(enabled&&entry)jumpTo(entry.p.anchor);});
document.addEventListener('pointerdown',e=>{if(!picker.hidden&&!picker.contains(e.target)&&!pageNumber.contains(e.target))closePagePicker();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!picker.hidden){e.preventDefault();closePagePicker();pageNumber.focus({preventScroll:true});}});
// A fixed-duration, interruptible scroll in the non-animated reading mode.
let scrollRun=0;
function cancelCoverScroll(){scrollRun++;}
function scrollToCover(){const token=++scrollRun,from=window.scrollY,start=performance.now();if(location.hash)try{history.replaceState(null,'',location.pathname+location.search);}catch(_){}function frame(now){if(token!==scrollRun||enabled)return;const t=clamp((now-start)/1000),eased=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;window.scrollTo(0,Math.round(from*(1-eased)));if(t<1)requestAnimationFrame(frame);else window.scrollTo(0,0);}requestAnimationFrame(frame);}
for(const type of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(type,cancelCoverScroll,{passive:true});
root.classList.add('js');
primeActivationVeil();toggle(enabled);fitPairs(document);fitVideos();applyGifLoops(document);motion.addEventListener('click',()=>{toggle(!enabled,true);});
$('#reread').addEventListener('click',e=>{e.preventDefault();rewindBook();});
$('#book-prev').addEventListener('click',()=>stepBy(-1));
$('#book-next').addEventListener('click',()=>stepBy(1));

// Fullscreen the reading edition, not its embedded video. iOS fallback fills the viewport.
const fullscreenButton=$('#book-fullscreen');
let readerFallback=false;
const nativeFullscreen=()=>document.fullscreenElement||document.webkitFullscreenElement;
function syncFullscreen(){
  const active=!!nativeFullscreen()||readerFallback;
  root.classList.toggle('reader-fullscreen',active);
  fullscreenButton.setAttribute('aria-pressed',String(active));
  const label=active?'全画面表示を終了':'冊子を全画面表示';
  fullscreenButton.setAttribute('aria-label',label);fullscreenButton.title=label;
  requestAnimationFrame(()=>{fitBookMaster();fitArt();fitVideos();});
}
async function exitReaderFullscreen(){
  readerFallback=false;
  if(nativeFullscreen())try{const exit=document.exitFullscreen||document.webkitExitFullscreen; if(exit)await exit.call(document);}catch(_){}
  syncFullscreen();
}
fullscreenButton.addEventListener('click',async()=>{
  if(!enabled||switchingMode)return;
  closePagePicker();
  if(nativeFullscreen()||readerFallback){await exitReaderFullscreen();return;}
  const request=root.requestFullscreen||root.webkitRequestFullscreen;
  if(request){try{await request.call(root);if(nativeFullscreen()){syncFullscreen();return;}}catch(_){}}
  readerFallback=true;syncFullscreen();
});
for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,()=>{if(nativeFullscreen())readerFallback=false;syncFullscreen();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&readerFallback&&picker.hidden){e.preventDefault();exitReaderFullscreen();}});

$('#contents-button').addEventListener('click',()=>{closePagePicker();toc.showModal();});for(const d of [toc]){$('.dialog-close',d).addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close();});}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){if(toc.open)toc.close();closePagePicker();if(!enabled&&a.matches('#ending .reread-link[href="#cover"]')){e.preventDefault();scrollToCover();return;}if(enabled){e.preventDefault();const target=a.getAttribute('href').slice(1);if(target==='cover'&&location.hash)history.replaceState(null,'',location.pathname+location.search);jumpTo(target);}return;}});
// Momentum belongs to the same gesture until 240ms of silence. A deliberate next gesture is required.
let wheelTotal=0,wheelLocked=false,wheelTimer=0,wheelDirection=0;
function internalScroll(target,dy){const el=target instanceof Element?target.closest('.text-leaf'):null;if(!el||el.scrollHeight<=el.clientHeight+3)return false;return dy>0?el.scrollTop+el.clientHeight<el.scrollHeight-2:el.scrollTop>2;}
window.addEventListener('wheel',e=>{if(!enabled||toc.open||e.ctrlKey||e.target.closest?.('.inline-player,video,#page-picker,#reading-number'))return;const dy=(Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX)*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);if(internalScroll(e.target,dy))return;e.preventDefault();clearTimeout(wheelTimer);wheelTimer=setTimeout(()=>{wheelLocked=false;wheelTotal=0;wheelDirection=0;},240);if(wheelLocked||busy){wheelLocked=true;return;}const sign=Math.sign(dy);if(wheelDirection&&wheelDirection!==sign)wheelTotal=0;wheelDirection=sign;wheelTotal+=Math.abs(dy);if(wheelTotal>=42){wheelLocked=true;stepBy(sign);}}, {passive:false});
let touch=null;
track.addEventListener('touchstart',e=>{if(!enabled||e.touches.length!==1||toc.open||e.target.closest?.('.inline-player,video,#page-picker,#reading-number,button')){touch=null;return;}const t=e.touches[0];touch={x:t.clientX,y:t.clientY,target:e.target,scrolling:false};},{passive:true});
track.addEventListener('touchmove',e=>{if(!touch||e.touches.length!==1)return;const t=e.touches[0],dy=touch.y-t.clientY,dx=touch.x-t.clientX;if(Math.abs(dx)+Math.abs(dy)<8)return;if(internalScroll(touch.target,dy)){touch.scrolling=true;return;}if(!touch.scrolling&&e.cancelable)e.preventDefault();},{passive:false});
track.addEventListener('touchend',e=>{if(!touch)return;const t=e.changedTouches[0],dx=touch.x-t.clientX,dy=touch.y-t.clientY;const d=Math.abs(dy)>=Math.abs(dx)?dy:dx;if(!touch.scrolling&&Math.abs(d)>=36&&!busy){if(e.cancelable)e.preventDefault();stepBy(Math.sign(d));}touch=null;},{passive:false});track.addEventListener('touchcancel',()=>{touch=null;});
window.addEventListener('keydown',e=>{if(!enabled||toc.open||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.('button,input,select,textarea,a,video'))return;let d=['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)?1:['ArrowUp','ArrowLeft','PageUp'].includes(e.key)?-1:0;if(e.key===' '&&e.shiftKey)d=-1;if(d){e.preventDefault();stepBy(d);}else if(e.key==='Home'||e.key==='End'){e.preventDefault();jumpTo(e.key==='Home'?'cover':'ending');}});
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(!enabled||singlePage()===mobile)return;closePagePicker();const anchor=reading===0?'cover':reading===layout.length+1?'ending':PAGES[lastLogical]?.anchor||'about';++epoch;busy=false;mobile=singlePage();fitBookMaster();buildLayout();jumpTo(anchor);},80);},{passive:true});if(location.hash&&enabled)jumpTo(decodeURIComponent(location.hash.slice(1)));$('#year').textContent=new Date().getFullYear();

// The stars follow the actual pointer, not the page. One bounded canvas, no input interception.
const trail=document.createElement('canvas');trail.id='stardust-trail';trail.setAttribute('aria-hidden','true');document.body.append(trail);
const ctx=trail.getContext('2d');let stars=[],raf=0,lastPoint=null,lastSpawn=0,dpr=1;
function fitTrail(){dpr=Math.min(devicePixelRatio||1,2);trail.width=Math.round(innerWidth*dpr);trail.height=Math.round(innerHeight*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);stars=[];lastPoint=null;}
fitTrail();window.addEventListener('resize',fitTrail,{passive:true});
function drawTrail(now){raf=0;ctx.clearRect(0,0,innerWidth,innerHeight);if(!enabled){stars=[];return;}stars=stars.filter(s=>now-s.t<s.life);for(const s of stars){const age=(now-s.t)/s.life,r=s.r*(1-age*.6),x=s.x+s.vx*age,y=s.y+s.vy*age+10*age*age;ctx.save();ctx.translate(x,y);ctx.rotate(s.rot+age*.55);ctx.globalAlpha=Math.min(1,(1-age)*2.1)*s.alpha;ctx.fillStyle=s.color;ctx.shadowColor='rgba(198,220,255,1)';ctx.shadowBlur=s.dot?6:11;ctx.beginPath();if(s.dot){ctx.arc(0,0,r*.58,0,Math.PI*2);}else{ctx.moveTo(0,-r);ctx.quadraticCurveTo(r*.22,-r*.22,r*.78,0);ctx.quadraticCurveTo(r*.22,r*.22,0,r);ctx.quadraticCurveTo(-r*.22,r*.22,-r*.78,0);ctx.quadraticCurveTo(-r*.22,-r*.22,0,-r);}ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='rgba(158,179,236,.76)';ctx.lineWidth=.6;ctx.stroke();ctx.restore();}if(stars.length)raf=requestAnimationFrame(drawTrail);}
function dust(x,y){if(!enabled)return;const now=performance.now();if(now-lastSpawn<31)return;lastSpawn=now;const distance=lastPoint?Math.hypot(x-lastPoint.x,y-lastPoint.y):0;if(distance<2&&lastPoint)return;const n=Math.min(3,Math.max(1,Math.ceil(distance/24)));for(let i=0;i<n;i++){const f=(i+1)/n,from=lastPoint&&distance<180?lastPoint:{x,y},dot=Math.random()<.24;stars.push({x:from.x+(x-from.x)*f+(Math.random()-.5)*15,y:from.y+(y-from.y)*f+(Math.random()-.5)*15,t:now,life:470+Math.random()*300,r:dot?1.0+Math.random()*1.6:3.0+Math.random()*3.8,vx:(Math.random()-.5)*22,vy:-7-Math.random()*18,rot:Math.random()*.9,alpha:.96+Math.random()*.04,dot,color:['#ffffff','#ffffff','#fcfdff','#eef7ff','#f4efff'][Math.floor(Math.random()*5)]});}lastPoint={x,y};if(stars.length>56)stars.splice(0,stars.length-56);if(!raf)raf=requestAnimationFrame(drawTrail);}
window.addEventListener('pointermove',e=>{dust(e.clientX,e.clientY);},{capture:true,passive:true});
for(const type of ['touchstart','touchmove'])window.addEventListener(type,e=>{if(e.touches.length===1)dust(e.touches[0].clientX,e.touches[0].clientY);},{capture:true,passive:true});
window.addEventListener('pointerdown',e=>dust(e.clientX,e.clientY),{capture:true,passive:true});
window.addEventListener('touchend',()=>{lastPoint=null;},{passive:true});window.addEventListener('pointerleave',()=>{lastPoint=null;},{passive:true});
// Poster probe starts after the first paints, rather than blocking cover initialization.
if('requestIdleCallback' in window)requestIdleCallback(()=>getPoster(),{timeout:2500});else setTimeout(()=>getPoster(),1800);
