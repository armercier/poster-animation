fetch('content.json', {cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(c=>{
 for(const key of ['eyebrow','title','authors','description']){const e=document.getElementById(key);e.textContent=c[key]||'';e.hidden=!c[key]}
 document.title=c.title||'Poster animation';document.getElementById('caption').textContent=c.media_caption||'';
 const url=new URL(c.media,location.href);if(!['http:','https:'].includes(url.protocol))throw Error('Unsupported media URL');
 const video=/\.(mp4|webm|mov)$/i.test(url.pathname);const e=document.createElement(video?'video':'img');e.src=url.href;
 if(video){e.autoplay=true;e.loop=true;e.muted=true;e.playsInline=true;e.controls=true;e.preload='metadata';e.poster='assets/preview.png';e.setAttribute('aria-label',c.media_caption||c.title)}else{e.alt=c.media_caption||c.title||'Scientific visualization'}
 document.getElementById('media').replaceChildren(e);
 for(const link of c.links||[]){try{const u=new URL(link.url,location.href);if(!['http:','https:'].includes(u.protocol))continue;const a=document.createElement('a');a.href=u.href;a.textContent=link.label||u.hostname;document.getElementById('links').append(a)}catch{}}
}).catch(()=>{document.getElementById('error').hidden=false});
