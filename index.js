import{a as p,S as f,i}from"./assets/vendor-DQvd0HNi.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))t(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&t(o)}).observe(document,{childList:!0,subtree:!0});function s(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function t(e){if(e.ep)return;e.ep=!0;const r=s(e);fetch(e.href,r)}})();const d="55034469-fe8c7c81350cc4405e2a2064a";function m(a){const n={key:d,q:a,image_type:"photo",orientation:"horizontal",safesearch:!0};return p.get("https://pixabay.com/api/",{params:n}).then(s=>s.data)}const l=document.querySelector(".gallery"),u=new f(".gallery a",{captionsData:"alt",captionDelay:250});u.refresh();function y(a){const s=a.map(t=>`
      <li class="gallery__item">
        <a href="${t.largeImageURL}">
          <img src="${t.webformatURL}" alt="${t.tags}" loading="lazy" />
        </a>
        <div class="info">
  <p class="info-item">
    <span class="info-title">Likes</span>
    <span class="info-value">${t.likes}</span>
  </p>
  <p class="info-item">
    <span class="info-title">Views</span>
    <span class="info-value">${t.views}</span>
  </p>
  <p class="info-item">
    <span class="info-title">Comments</span>
    <span class="info-value">${t.comments}</span>
  </p>
  <p class="info-item">
    <span class="info-title">Downloads</span>
    <span class="info-value">${t.downloads}</span>
  </p>
</div>
      </li>
    `).join("");l.innerHTML=s,u.refresh()}function g(){l.innerHTML=""}function h(){document.querySelector(".loader").classList.add("active")}function L(){document.querySelector(".loader").classList.remove("active")}const c=document.querySelector(".form");c.addEventListener("submit",async a=>{a.preventDefault();const s=c.querySelector('input[name="search-text"]').value.trim();if(!s){i.warning({message:"Please enter a search term!"});return}h(),g();try{const e=(await m(s)).hits;if(e.length===0){i.error({message:"Sorry, there are no images matching your search query. Please try again!"});return}y(e)}catch{i.error({message:"Something went wrong. Please try again later!"})}finally{L()}});
//# sourceMappingURL=index.js.map
