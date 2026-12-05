'use strict';
const $=id=>document.getElementById(id), address='Demirtaş Davet Evi, Demirtaş Cumhuriyet, Küçük Sanayi 1. Cd. No:4, Osmangazi, Bursa';
const maps=(p={})=>'https://www.google.com/maps/dir/?'+new URLSearchParams({api:'1',destination:address,travelmode:'driving',...p});
const paths=['M4 21V3h13v18M8 21V7l9-4M13 12h1','M12 3l4 4-4 4-4-4z M11 13a6 6 0 1 0 0 8 M13 13a6 6 0 1 1 0 8','M3 21h18v-7H3z M6 14V9h12v5 M12 9V4 M12 2v1','M9 18V5l12-2v13 M9 18a3 3 0 1 1-3-3h3 M21 16a3 3 0 1 1-3-3h3','M12 22S4 15 4 9a8 8 0 1 1 16 0c0 6-8 13-8 13z M12 6a3 3 0 1 0 0 6 3 3 0 1 0 0-6','M2 18h20 M5 18V5 M19 18V5 M5 7q7 12 14 0','M3 16l2-7h14l2 7v4h-3v-2H6v2H3z M6 14h2 M16 14h2','M3 21V8h8v13 M11 21V3h10v18 M6 11h2 M15 7h2 M15 12h2','M4 4h16v15H4z M4 11h16 M7 19v3 M17 19v3 M7 15h1 M16 15h1'];
const icon=i=>`<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${paths[i]}"/></svg></span>`;
const programs=[['Karşılama','Misafirlerimizin karşılanması ve salona teşrifi.'],['Yüzük Merasimi','Nişan yüzüklerinin takılması, dualar ve kurdele kesimi.'],['Pasta & İkram','Nişan pastası ve misafirlerimize özel ikramlar.'],['Kadınlar Arası Eğlence','Müzik, oyunlar ve sevdiklerimizle keyifli kutlama anları.']];
const routes=[
['Bulunduğum konumdan','Özel araç · otomatik rota','Google Haritalar mevcut konumunuzu kullanarak mekâna rota oluşturur.',{},4],
['İzmit Körfezi üzerinden','Kara yolu · feribotsuz · ücretli yollardan kaçın','İzmit → Gölcük → Karamürsel → Demirtaş Davet Evi. İstanbul yönünden körfezi dolaşmak isteyenler için.',{waypoints:'İzmit, Kocaeli|Gölcük, Kocaeli|Karamürsel, Kocaeli',avoid:'tolls,ferries'},6],
['Bursa içinden','Kent Meydanı başlangıçlı örnek rota','Bursa Kent Meydanı → Demirtaş Davet Evi. Başlangıç noktanızı haritada değiştirebilirsiniz.',{origin:'Kent Meydanı, Osmangazi, Bursa'},7],
['Toplu taşıma','Mevcut konumdan · otobüs ve aktarmalar','Google Haritalar üzerinden mevcut konumunuzdan toplu taşıma seçeneklerini kontrol edin. Seferler ve aktarmalar değişebilir.',{travelmode:'transit'},8]];
$('loadMap').onclick=()=>{const f=document.createElement('iframe');f.title='Demirtaş Davet Evi';f.src='https://maps.google.com/maps?q='+encodeURIComponent(address)+'&z=15&output=embed';const status=document.createElement('p');status.className='map-status';status.textContent='Harita yükleniyor…';status.setAttribute('role','status');const link=document.createElement('a');link.href=maps();link.target='_blank';link.rel='noopener';link.className='btn secondary';link.textContent='Google Haritalar’da aç';f.addEventListener('load',()=>status.remove(),{once:true});$('map').replaceChildren(status,f,link);$('map').classList.add('loaded');};
$('calendar').innerHTML=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(d=>`<span class="weekday">${d}</span>`).join('')+'<span></span>'+Array.from({length:31},(_,i)=>`<span class="${i===11?'selected':''}">${i+1}</span>`).join('');
const start=Date.parse('2026-12-12T13:00:00+03:00'),end=Date.parse('2026-12-12T16:00:00+03:00');$('clock').innerHTML=['Gün','Saat','Dakika','Saniye'].map(t=>`<div><strong>00</strong><small>${t}</small></div>`).join('');function tick(){const n=Date.now(),s=Math.max(0,Math.floor((start-n)/1000));[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach((v,i)=>$('clock').querySelectorAll('strong')[i].textContent=String(v).padStart(2,'0'));$('message').textContent=n>=end?'Mutluluğumuza ortak olduğunuz için teşekkür ederiz.':n>=start?'Bugün bizim günümüz!':'';}tick();setInterval(tick,1000);
let timer;function toast(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',3000);} $('copyAddress').onclick=function(){function fallback(){var field=document.createElement('textarea');field.value=address;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();field.setSelectionRange(0,address.length);var ok=false;try{ok=document.execCommand('copy');}catch(e){}document.body.removeChild(field);if(ok){toast('Adres kopyalandı.');}else{window.prompt('Adresi kopyalayın:',address);}}if(navigator.clipboard && navigator.clipboard.writeText){navigator.clipboard.writeText(address).then(function(){toast('Adres kopyalandı.');},fallback);}else{fallback();}};
$('addCalendar').onclick=()=>$('dialog').showModal();$('close').onclick=()=>$('dialog').close();$('google').href='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:'Serap & Selahattin Nişan Töreni',dates:'20261212T100000Z/20261212T130000Z',ctz:'Europe/Istanbul',location:address});$('ics').onclick=()=>{location.href='Nisan.ics';};const unusedCalendarDownload=()=>{const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SS//Nisan//TR','BEGIN:VEVENT','UID:ss-20261212@invitation','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,''),'DTSTART:20261212T100000Z','DTEND:20261212T130000Z','SUMMARY:Serap & Selahattin Nişan Töreni','LOCATION:'+address.replace(/,/g,'\\,'),'END:VEVENT','END:VCALENDAR'].join('\r\n')+'\r\n';const u=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='Nisan.ics';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};$('share').onclick=async()=>{if(location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname)){toast('Önce siteyi internette yayınlayın.');return;}const data={title:'Serap & Selahattin',text:'Nişanımıza davetlisiniz! 12 Aralık 2026 · 13.00–16.00',url:'https://tjm2z7hwr2-spec.github.io/12-12-2026/'};if(navigator.share){try{await navigator.share(data);return;}catch(e){if(e.name==='AbortError')return;}}window.open('https://wa.me/?text='+encodeURIComponent(data.text+'\n'+data.url),'_blank','noopener');};

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:.65,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:480,easing:'ease-out'});observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('main>.panel:not(.hero)').forEach(el=>observer.observe(el));}

// Scroll-aware navigation: all route cards and the closing area belong to Konum.
const mobileLinks=[...document.querySelectorAll('.mobile-nav a')];
const navSections=[['#home',document.querySelector('.hero')],['#date',$('countdown')],['#program',$('program')],['#location',$('location')]];
let navFrame=0;
function syncMobileNav(){
  navFrame=0;
  const viewport=window.visualViewport;
  const line=(viewport?.offsetTop||0)+Math.min(300,(viewport?.height||window.innerHeight)*0.43);
  let active='#home';
  for(const [hash,section] of navSections){if(section.getBoundingClientRect().top<=line)active=hash;}
  mobileLinks.forEach(a=>{if(a.getAttribute('href')===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
}
function scheduleNav(){if(!navFrame)navFrame=requestAnimationFrame(syncMobileNav);}
window.addEventListener('scroll',scheduleNav,{passive:true});
window.addEventListener('resize',scheduleNav,{passive:true});
window.addEventListener('hashchange',scheduleNav);
window.addEventListener('pageshow',scheduleNav);
window.addEventListener('load',scheduleNav);
window.visualViewport?.addEventListener('resize',scheduleNav);
if('ResizeObserver' in window)new ResizeObserver(scheduleNav).observe(document.querySelector('main'));
syncMobileNav();
