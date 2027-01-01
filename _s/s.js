/* Visit counter for the sample sites: no cookies, nothing stored on the visitor's device, no names.
   Counts an opening, how far the page was read, for how long, and taps on phone or map links. */
(function(){
var K='phc_wFcsrZ9SKaAnEXjjhzPxk38Dc9t9F9BSPwxnRzX8BwT6',U='https://eu.i.posthog.com/i/v0/e/',q=location.search,L=null
try{q+=(performance.getEntriesByType('navigation')[0].name.split('?')[1]||'').replace(/^/,'&')}catch(e){}
try{if(/[?&]ben\b/.test(q))localStorage.benim='1';L=localStorage.benim}catch(e){}
var site=(location.pathname.match(/sofia-sites\/([^\/]+)/)||[])[1]||'other',d=document,bg=!/^en/.test(d.documentElement.lang||'bg')
function note(){var f=d.querySelectorAll('footer');f=f[f.length-1];if(!f||f.querySelector('[data-sn]'))return
 var p=d.createElement('p'),er=d.querySelector('script[src*="sentry"]')||self.Sentry||self.sentryOnLoad,a=d.createElement('a');p.setAttribute('data-sn','');a.href='https://saytarnica.com/';a.target='_blank';a.rel='noopener';a.textContent=bg?'Сайтарница':'Saytarnica';a.style.cssText='color:inherit;text-decoration:underline;display:inline;min-height:0;padding:0;margin:0;font:inherit'
 p.append(bg?'Примерът е направен от ':'This sample was made by ',a,bg?', за да го покажем на собственика. Ако бизнесът е ваш и не го искате, обадете се на 0899 877 218 и го сваляме. Броим посещенията без бисквитки и без лични данни'+(er?', а грешките ни съобщава Sentry в ЕС':'')+'.':', to show it to the owner. If this is your business and you do not want it, call 0899 877 218 and we take it down. Visits are counted without cookies or personal data'+(er?'; errors are reported by Sentry in the EU':'')+'.')
 p.style.cssText='font-size:12px;line-height:1.4;opacity:.7;margin:14px 0 0;text-align:inherit;max-width:60ch;flex-basis:100%;grid-column:1/-1';f.appendChild(p);if(p.getBoundingClientRect().left<8){p.style.maxWidth='none';p.style.padding='0 max(20px,5vw) 24px'}}
note()
if(L&&!/[?&]dene\b/.test(q))return
if((navigator.webdriver&&!/[?&]dene\b/.test(q))||(navigator.globalPrivacyControl||navigator.doNotTrack=='1'))return
var id=(self.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Math.random()).slice(2)+Date.now(),t0=Date.now(),max=0,seen={},own=0,hid=0
function send(e,p){p=p||{};p.site=site;p.$current_url=location.origin+location.pathname;p.$pathname=location.pathname;p.$host=location.host;p.cihaz=Math.min(screen.width,screen.height)<600?'telefon':Math.min(screen.width,screen.height)<900?'tablet':'bilgisayar'
 p.$process_person_profile=false;p.$geoip_disable=true;p.$session_id=undefined;if(/[?&]dene\b/.test(q))p.deneme=true
 var b=JSON.stringify({api_key:K,event:e,distinct_id:id,properties:p,timestamp:new Date().toISOString()})
 try{fetch(U,{method:'POST',body:b,headers:{'Content-Type':'text/plain'},keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(function(){})}catch(x){}}
function depth(){var h=Math.max(d.documentElement.scrollHeight,1);max=Math.max(max,Math.min(100,Math.round((scrollY+innerHeight)/h*100)))}
var tk=0;addEventListener('scroll',function(){if(tk)return;tk=1;setTimeout(function(){tk=0;depth()},400)},{passive:true})
addEventListener('click',function(e){own=1;var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href'),k=/^tel:/.test(h)?'telefon':/^mailto:/.test(h)?'mail':/maps|google\.[a-z]+\/maps/.test(h)?'harita':/panel/.test(h)?'panel':'';if(k&&!seen[k]){seen[k]=1;send('tik',{tur:k})}},{passive:true,capture:true})
function bye(){var s=Math.round((Date.now()-t0)/1000);depth();send('cikti',{saniye:s,yuzde:max,dokundu:!!own})}
addEventListener('visibilitychange',function(){if(d.visibilityState=='hidden'&&!hid){hid=1;bye()}})
var ref='';try{ref=d.referrer?new URL(d.referrer).hostname:''}catch(e){}
send('$pageview',{$referring_domain:ref||'$direct',dil:bg?'bg':'en'})
})()
