let authMode = "login";
function qs(id){return document.getElementById(id)}
function toggleMenu(){qs("navLinks")?.classList.toggle("active")}
document.addEventListener('click',e=>{if(e.target.matches('.nav-links a')) qs('navLinks')?.classList.remove('active')})
function openAuth(mode){authMode=mode;qs("authModal").style.display="flex";updateAuthUI()}
function closeAuth(){qs("authModal").style.display="none"}
function switchAuth(){authMode=authMode==="login"?"signup":"login";updateAuthUI()}
function updateAuthUI(){qs("authTitle").innerText=authMode==="login"?"Login":"Create Account";qs("nameField").style.display=authMode==="signup"?"block":"none";qs("switchText").innerText=authMode==="login"?"Create account":"Already have account? Login"}
function authSubmit(){const n=qs("nameField").value.trim(),e=qs("email").value.trim(),p=qs("password").value.trim();if(authMode==="signup"&&!n){showToast("Please enter your full name");return}if(!e||!p){showToast("Please fill all required fields");return}if(!e.includes('@')){showToast('Please enter a valid email');return}const finalName=authMode==="signup"?n:e.split("@")[0];qs("website").style.display="none";qs("dashboard").style.display="block";qs("authModal").style.display="none";qs("userName").innerText=finalName;qs("profileName").innerText=finalName;qs("profileEmail").innerText=e;window.scrollTo(0,0);showToast('Welcome to your dashboard')}
function logout(){qs("dashboard").style.display="none";qs("website").style.display="block";['email','password','nameField'].forEach(id=>{if(qs(id))qs(id).value=''});showToast('Logged out successfully');window.scrollTo(0,0)}
function showToast(msg){let t=qs('toast'); if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)} t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)}
function scrollToSection(id){document.getElementById(id)?.scrollIntoView({behavior:'smooth'})}
function searchProperties(){const loc=qs('searchLocation')?.value || 'your selected location'; const type=qs('searchType')?.value || 'property'; const budget=qs('searchBudget')?.value || 'budget'; showToast(`Searching ${type} in ${loc} within ${budget}`); setTimeout(()=>{ if(!location.pathname.endsWith('properties.html')) location.href='properties.html'; },700)}
function bookVisit(name){showToast(`Visit request sent for ${name}. Please login/signup to track it.`); setTimeout(()=>openAuth('signup'),900)}
function viewProperty(name){showToast(`Opening details for ${name}`); setTimeout(()=>location.href='property-details.html',500)}
function contactAgent(name){showToast(`${name} will contact you shortly`); setTimeout(()=>openAuth('signup'),800)}
function readArticle(title){showToast(`Opening article: ${title}`)}
function sendContact(){const n=qs('contactName')?.value.trim(),e=qs('contactEmail')?.value.trim(),m=qs('contactMessage')?.value.trim();if(!n||!e||!m){showToast('Please fill name, email, and message');return}showToast('Message sent successfully. Our team will contact you soon.');['contactName','contactEmail','contactPhone','contactMessage'].forEach(id=>{if(qs(id))qs(id).value=''})}
function showDashTab(tab,el){document.querySelectorAll('.dash-tab').forEach(d=>d.classList.remove('active'));qs('dash-'+tab)?.classList.add('active');document.querySelectorAll('.sidebar a').forEach(a=>a.classList.remove('active'));el?.classList.add('active')}
const reveals=document.querySelectorAll(".reveal");function revealOnScroll(){reveals.forEach(el=>{if(el.getBoundingClientRect().top<window.innerHeight-80)el.classList.add("show")})}window.addEventListener("scroll",revealOnScroll);window.addEventListener("load",revealOnScroll);
