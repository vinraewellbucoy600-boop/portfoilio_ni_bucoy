(function () {
'use strict';

var header = document.getElementById('header');
var nav = document.getElementById('nav');
var navToggle = document.getElementById('nav-toggle');
var navLinks = document.querySelectorAll('.nav a');
var contactForm = document.getElementById('contact-form');
var yearEl = document.getElementById('year');

function init() {
    if (yearEl)
        yearEl.textContent = new Date().getFullYear();

    initNav();
    initReveal();
    initSkillBars();
    initContact();
    initPortfolioFilter();
    initStatCards();
}

function initNav() {

navToggle.addEventListener('click', function () {

nav.classList.toggle('open');

navToggle.querySelector('i').className =
nav.classList.contains('open')
? 'fas fa-times'
: 'fas fa-bars';

});

navLinks.forEach(function(link){

link.addEventListener('click',function(){

nav.classList.remove('open');

navToggle.querySelector('i').className='fas fa-bars';

});

});

var sections=document.querySelectorAll('section[id]');

var observer=new IntersectionObserver(function(entries){

entries.forEach(function(entry){

if(!entry.isIntersecting) return;

var id=entry.target.id;

navLinks.forEach(function(link){

link.classList.toggle(
'active',
link.getAttribute('href')==='#'+id
);

});

});

},{
rootMargin:'-40% 0px -55% 0px',
threshold:0
});

sections.forEach(function(s){
observer.observe(s);
});

}

function initReveal(){

var observer=new IntersectionObserver(
function(entries){

entries.forEach(function(entry){

if(entry.isIntersecting){

entry.target.classList.add('visible');

observer.unobserve(entry.target);

}

});

},
{threshold:0.1}
);

document.querySelectorAll('.reveal')
.forEach(function(el){

observer.observe(el);

});

}

function initSkillBars(){

var about=document.getElementById('about');

if(!about) return;

function animate(){

about.querySelectorAll('.skill-row')
.forEach(function(row){

var pct=parseInt(
row.dataset.skill,10
)||0;

var fill=row.querySelector(
'.skill-row__fill'
);

var label=row.querySelector(
'.skill-pct'
);

if(fill)
fill.style.width=pct+'%';

if(label){

var cur=0;

function step(){

cur+=2;

if(cur>=pct){

label.textContent=
pct+'%';

return;

}

label.textContent=
cur+'%';

requestAnimationFrame(step);

}

requestAnimationFrame(step);

}

});

}

var obs=
new IntersectionObserver(
function(entries){

if(entries[0].isIntersecting){

animate();

obs.disconnect();

}

},
{threshold:0.2}
);

obs.observe(about);

}

function initPortfolioFilter(){

var buttons=
document.querySelectorAll(
'.portfolio-filters button'
);

var items=
document.querySelectorAll(
'.portfolio-item'
);

buttons.forEach(function(btn){

btn.addEventListener(
'click',
function(){

buttons.forEach(
function(b){

b.classList.remove(
'active'
);

});

btn.classList.add(
'active'
);

var filter=
btn.dataset.filter;

items.forEach(function(item){

if(filter==='all'){

item.style.display='flex';

}else{

var cats=
item.dataset.cat||'';

item.style.display=
cats.indexOf(filter)>=0
?'flex'
:'none';

}

});

});

});

}

function initStatCards(){

document.querySelectorAll(
'.stat-card'
)
.forEach(function(card){

card.addEventListener(
'mouseenter',
function(){

document
.querySelectorAll(
'.stat-card'
)
.forEach(function(c){

c.classList.remove(
'active'
);

});

card.classList.add(
'active'
);

});

});

}

function initContact(){

if(!contactForm)return;

contactForm.addEventListener(
'submit',
function(e){

e.preventDefault();

alert(
'Message sent successfully!'
);

contactForm.reset();

});

}

if(document.readyState
==='loading'){

document.addEventListener(
'DOMContentLoaded',
init
);

}else{

init();

}

})();