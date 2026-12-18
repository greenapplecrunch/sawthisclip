const dialog=document.querySelector('dialog'), video=dialog.querySelector('video'), chapters=document.querySelector('#chapters');
for(const btn of document.querySelectorAll('.cover')) btn.onclick=()=>{
 document.querySelector('#now').textContent=btn.parentElement.querySelector('h2').textContent;
 chapters.style.display=btn.dataset.file.includes('The-Computer')?'flex':'none';
 video.src=btn.dataset.file; dialog.showModal(); video.play().catch(()=>{});
};
chapters.onclick=e=>{if(e.target.dataset.at)video.currentTime=+e.target.dataset.at};
document.querySelector('#closePlayer').onclick=()=>dialog.close();
dialog.onclose=()=>{video.pause();video.removeAttribute('src');video.load()};
