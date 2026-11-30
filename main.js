(function(){
var h=document.querySelector('.hamb'),n=document.getElementById('navlinks'),r=document.documentElement;
if(h&&n){h.addEventListener('click',function(){var o=n.classList.toggle('open');h.setAttribute('aria-expanded',o?'true':'false');r.style.overflow=o?'hidden':'';});
n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');h.setAttribute('aria-expanded','false');r.style.overflow='';}});
window.addEventListener('resize',function(){if(window.innerWidth>900){n.classList.remove('open');r.style.overflow='';}});}
})();
