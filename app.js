(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const variant = new URLSearchParams(location.search).get('invite') === 'wedding' ? 'wedding' : 'dham';
  const data = window.INVITE_DATA[variant];
  const day = value => new Date(value + 'T12:00:00+05:30');
  const format = (value, options) => day(value).toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata', ...options });
  const prettyDate = format(data.date, { day: 'numeric', month: 'long', year: 'numeric' });
  const mapsURL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(data.mapsQuery);
  let opened = false, dateRevealed = false, toastTimer, countdownTimer;
  $('cover-date').textContent = prettyDate.toUpperCase();
  $('hero-event').textContent = data.title;
  $('hero-date').textContent = prettyDate + ' · ' + data.region;
  $('date-weekday').textContent = format(data.date, { weekday: 'long' }).toUpperCase();
  $('date-number').textContent = format(data.date, { day: 'numeric' });
  $('date-month').textContent = format(data.date, { month: 'long' });
  $('date-year').textContent = format(data.date, { year: 'numeric' }).split('').join(' ');
  $('scroll-event').textContent = data.title;
  $('scroll-time').textContent = data.time + ' · ' + data.venue;
  $('venue-name').textContent = data.venue;
  $('venue-address').textContent = data.address;
  $('programme-note').textContent = data.note;
  $('map-link').href = $('directions').href = mapsURL;
  $('map-link').setAttribute('aria-label', 'Search for ' + data.venue + ' on Google Maps');
  if (variant === 'wedding') {
    $('venue-photo').hidden = true;
    $('map-region').textContent = data.region;
  }
  $('original-card').src = data.card;
  $('original-card').alt = 'Original invitation for Shwetik and Tanuj. ' + data.title + ', ' + prettyDate + ', ' + data.time + ', ' + data.address + '.';
  document.title = 'Shwetik & Tanuj · ' + data.title;
  document.querySelector('meta[name=description]').content = 'The Sharma family invites you to celebrate Shwetik & Tanuj. ' + data.title + ', ' + prettyDate + ', ' + data.address + '.';

  data.events.forEach(event => {
    const card = document.createElement('article');
    card.className = 'event-card reveal';
    // Data in invite-data.js is trusted, local wedding copy. Use textContent for all content.
    [['span','event-motif',event.motif],['span','eyebrow',format(event.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'}).toUpperCase()],['h3','',event.title],['p','event-time',event.time],['p','event-venue',event.venue],['p','event-description',event.description]].forEach(([tag,className,text]) => {
      const el = document.createElement(tag); el.className = className; el.textContent = text; card.append(el);
    });
    $('event-grid').append(card);
  });
  window.INVITE_DATA.contacts.forEach(number => {
    const link = document.createElement('a');
    const displayNumber = '+91 ' + number.slice(0, 5) + ' ' + number.slice(5);
    link.href = 'tel:+91' + number;
    link.textContent = displayNumber;
    link.setAttribute('aria-label', 'Call Sharma family at ' + displayNumber);
    $('contacts').append(link);
  });

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    for (let i=0; i<12; i++) {
      const petal=document.createElement('i'); petal.className='petal'; petal.style.left=(i*8.3)+'%';
      petal.style.setProperty('--duration',(13+i%5*2)+'s'); petal.style.setProperty('--delay',(-i*1.9)+'s'); $('petals').append(petal);
    }
  }
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
  }, { threshold: .12 }) : null;
  document.querySelectorAll('.reveal').forEach(el => observer ? observer.observe(el) : el.classList.add('visible'));

  const music = $('invitation-music');
  let musicStarted = false;
  function playMusic() {
    music.play().catch(() => {
      $('music-label').textContent = 'Play music';
    });
  }
  music.addEventListener('play', () => { $('music-label').textContent = 'Pause music'; });
  music.addEventListener('pause', () => { $('music-label').textContent = 'Play music'; });
  $('music-toggle').addEventListener('click', () => {
    if (music.paused) playMusic();
    else music.pause();
  });

  $('open-book').addEventListener('click', () => {
    if (opened) return; opened=true; $('open-book').classList.add('opening'); $('open-book').disabled=true;
    if (!musicStarted) {
      musicStarted = true;
      playMusic();
    }
    setTimeout(() => {
      $('invitation').inert=false; $('invitation').setAttribute('aria-hidden','false');
      document.body.classList.remove('is-closed'); document.body.classList.add('has-opened');
      $('entrance').classList.add('is-away');
      window.scrollTo({top:0,behavior:'instant'});
      $('couple-heading').setAttribute('tabindex','-1'); $('couple-heading').focus({preventScroll:true});
    }, reducedMotion ? 0 : 1350);
  });
  $('replay').addEventListener('click', () => {
    document.body.classList.add('is-closed'); document.body.classList.remove('has-opened');
    $('invitation').inert=true; $('invitation').setAttribute('aria-hidden','true'); $('entrance').classList.remove('is-away');
    $('open-book').classList.remove('opening'); $('open-book').disabled=false; opened=false;
    $('open-book').focus({preventScroll:true});
  });
  function burst() {
    if (reducedMotion) return;
    for(let i=0;i<32;i++){
      const piece=document.createElement('i'); piece.className='confetti';
      piece.style.setProperty('--x',(30+Math.random()*40)+'vw'); piece.style.setProperty('--dx',(-170+Math.random()*340)+'px');
      piece.style.setProperty('--dy',(100+Math.random()*400)+'px'); piece.style.setProperty('--color',['#c18a8d','#d5b571','#909b71','#e8c7a6'][i%4]);
      piece.style.setProperty('--delay',(Math.random()*.25)+'s'); document.body.append(piece); setTimeout(()=>piece.remove(),2400);
    }
  }
  function countdown(){
    if(!data.start){ $('countdown-title').textContent='Save the date · '+prettyDate; $('countdown').hidden=true; return; }
    const remaining = new Date(data.start).getTime()-Date.now();
    if(remaining<=0){ $('countdown-title').textContent='With love and gratitude, thank you for celebrating with us.'; $('countdown').replaceChildren(); clearInterval(countdownTimer); return; }
    const seconds=Math.floor(remaining/1000);
    const values=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60];
    if(!$('countdown').children.length) ['DAYS','HOURS','MINS','SECS'].forEach(label=>{
      const item=document.createElement('div');item.className='countdown-item';const value=document.createElement('strong');const unit=document.createElement('span');unit.textContent=label;item.append(value,unit);$('countdown').append(item);
    });
    [...$('countdown').children].forEach((el,i)=>el.firstElementChild.textContent=String(values[i]).padStart(2,'0'));
  }
  function revealDate(){
    if(dateRevealed)return;dateRevealed=true;$('scroll-stage').classList.add('unrolled');$('scroll-paper').setAttribute('aria-hidden','false');
    $('reveal-date').setAttribute('aria-expanded','true');$('reveal-date').setAttribute('aria-label','Date revealed: '+prettyDate);
    $('pull-hint').setAttribute('aria-expanded', 'true');
    $('pull-hint-label').textContent = 'Date revealed';
    setTimeout(()=>{ $('date-extras').hidden=false;countdown(); if(data.start)countdownTimer=setInterval(countdown,1000);burst(); },reducedMotion?0:1000);
  }
  let startY=null;
  $('reveal-date').addEventListener('pointerdown',e=>{startY=e.clientY;$('reveal-date').setPointerCapture(e.pointerId)});
  $('reveal-date').addEventListener('pointermove',e=>{if(startY!==null && e.clientY-startY>25)revealDate()});
  $('reveal-date').addEventListener('pointerup',()=>{startY=null});
  $('reveal-date').addEventListener('pointercancel',()=>{startY=null});
  $('reveal-date').addEventListener('click',revealDate);
  $('pull-hint').addEventListener('click', revealDate);
  function toast(message){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').classList.add('show');toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3500)}
  $('copy-address').addEventListener('click',async()=>{
    try { if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(data.address)} else {
      const field=document.createElement('textarea');field.value=data.address;field.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();if(!ok)throw new Error('copy unavailable');
    } toast('Venue address copied.'); } catch {toast('Address: '+data.address)}
  });
  $('calendar').addEventListener('click',()=>{
    const escapeICS=value=>value.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
    const utc=value=>new Date(value).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
    let dates;
    if(data.start){ // A one-hour calendar marker; the event's finish time was not supplied.
      dates=['DTSTART:'+utc(data.start),'DURATION:PT1H'];
    }else{
      const next=new Date(day(data.date));next.setUTCDate(next.getUTCDate()+1);
      dates=['DTSTART;VALUE=DATE:'+data.date.replace(/-/g,''),'DTEND;VALUE=DATE:'+next.toISOString().slice(0,10).replace(/-/g,'')];
    }
    const description='Shwetik & Tanuj — '+data.title+'. '+data.time+'. '+(data.start?'Calendar reminder uses a one-hour slot; event end time is not specified. ':'')+mapsURL;
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Shwetik and Tanuj//Wedding Invitation//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:shwetik-tanuj-'+variant+'-2027@invitation.local','DTSTAMP:'+utc(Date.now()),...dates,'SUMMARY:'+escapeICS('Shwetik & Tanuj · '+data.title),'LOCATION:'+escapeICS(data.address),'DESCRIPTION:'+escapeICS(description),'END:VEVENT','END:VCALENDAR'];
    // Fold long UTF-8 lines to the iCalendar 75-octet limit.
    const fold=line=>{let result='',part='',bytes=0;for(const c of line){const n=new TextEncoder().encode(c).length;if(bytes+n>74){result+=part+'\r\n';part=' ';bytes=1}part+=c;bytes+=n}return result+part};
    const blob=new Blob([lines.map(fold).join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'});
    const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='shwetik-tanuj-'+variant+'.ics';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);toast('Calendar invitation downloaded. Open it to save the date.');
  });
  $('view-card').addEventListener('click',()=>{$('card-dialog').showModal();});
  $('close-card').addEventListener('click',()=>{$('card-dialog').close();});
  $('card-dialog').addEventListener('click',e=>{if(e.target===$('card-dialog')){const r=$('card-dialog').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('card-dialog').close();}});
  document.addEventListener('visibilitychange',()=>{document.querySelectorAll('.petal').forEach(el=>el.style.animationPlayState=document.hidden?'paused':'running')});
})();
