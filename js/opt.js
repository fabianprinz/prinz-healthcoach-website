(function(){var b=document.querySelector('.mcta');if(!b)return;var f=document.querySelector('footer'),nl=document.querySelector('.newsletter');
function u(){var y=window.scrollY,show=y>500;if(f&&f.getBoundingClientRect().top<window.innerHeight)show=false;if(nl){var r=nl.getBoundingClientRect();if(r.top<window.innerHeight&&r.bottom>0)show=false}b.classList.toggle('on',show)}
window.addEventListener('scroll',u,{passive:true});u()})();
