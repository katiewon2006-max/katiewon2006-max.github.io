(()=>{
 const guide=document.createElement('div');guide.id='scroll-guide';guide.setAttribute('aria-hidden','true');guide.innerHTML='<span>스크롤하여 계속하기</span><svg viewBox="0 0 32 24" width="26" height="20"><path d="M7 4l9 8 9-8M7 12l9 8 9-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';document.body.append(guide);
 const $=s=>document.querySelector(s);let basketReady=false, timer, moving=false;
 function basket(){clearTimeout(timer);basketReady=false;if($('#step-4').checked)timer=setTimeout(()=>{basketReady=true;update()},700);update()}
 function update(){const h=innerHeight;const sections=[['.cover-scroll',()=>true],['.story-panel',()=>basketReady],['.emotion-panel',()=>document.body.classList.contains('emotion-complete')],['.memory-continuation .scene',()=>true],['.memory-continuation .answer',()=>true],['.later-scenes .linked-scene',()=>!$('.street-locked').hidden],['.street-locked',()=>!$('#gacha-section').hidden],['#gacha-section',()=>!$('#share-track').hidden],['#share-track',()=>{const r=$('#share-track').getBoundingClientRect();return -r.top<h*.85||!$('#ending-track').hidden}]];
 let active=null;for(const [sel,ready] of sections){const el=$(sel);if(!el||!el.getClientRects().length)continue;const r=el.getBoundingClientRect();if(r.top<=h*.12&&r.bottom>=h*.88){active={ready,sel};break}}
 const dialog=$('.interview-dialog');let show=!!active&&active.ready()&&!moving&&!dialog.open;
 // Avoid covering the street photo modal or the existing share intro hint.
 if(active?.sel==='.street-locked'){try{if($('.street-locked iframe').contentDocument.querySelector('#photoModal.open'))show=false}catch{}}

 guide.classList.toggle('visible',show);
 }
 let idle;addEventListener('scroll',()=>{moving=true;update();clearTimeout(idle);idle=setTimeout(()=>{moving=false;update()},400)},{passive:true});addEventListener('resize',update);document.querySelectorAll('.step-input').forEach(e=>e.addEventListener('change',basket));addEventListener('message',()=>requestAnimationFrame(update));new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['class','hidden','open'],subtree:true});basket();setInterval(update,250);
})();
