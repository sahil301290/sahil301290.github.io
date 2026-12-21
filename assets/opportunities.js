'use strict';
// Optional country counter: no third-party requests before consent.
(() => {
 const enable=document.getElementById('visitor-enable'), disable=document.getElementById('visitor-disable'), host=document.getElementById('visitor-counter');
 if(!enable || !disable || !host) return;
 const key='sahil-flagcounter-opt-in';
 function set(on, remember=true){
  if(remember) {try{localStorage.setItem(key,on?'yes':'no');}catch{}}
  enable.hidden=on;disable.hidden=!on;host.replaceChildren();
  if(!on) return;
  const a=document.createElement('a');a.href='https://info.flagcounter.com/HdFm';a.target='_blank';a.rel='noopener noreferrer';
  const img=document.createElement('img');img.alt='Flag Counter country-level visitor statistics';img.referrerPolicy='no-referrer';
  img.addEventListener('error',()=>{host.textContent='Visitor statistics are temporarily unavailable or blocked by your browser.';});
  a.append(img);host.append(a);img.src='https://s01.flagcounter.com/count2/HdFm/bg_FFFFFF/txt_1A365D/border_E2E8F0/columns_3/maxflags_12/viewers_3/labels_1/pageviews_1/flags_0/percent_0/';
 }
 enable.addEventListener('click',()=>set(true));disable.addEventListener('click',()=>set(false));
 try{if(localStorage.getItem(key)==='yes')set(true,false);}catch{}
})();
(() => {
 const form=document.getElementById('internship-form');if(!form)return;
 const status=document.getElementById('form-status'),panel=document.getElementById('draft-panel'),draft=document.getElementById('draft-text'),submit=document.getElementById('application-submit'),mode=document.getElementById('application-mode');
 submit.disabled=false;
 const recipient='s.sharma@ulster.ac.uk';
 const endpoint=window.SAHIL_SITE?.applicationEndpoint?.trim() || '';
 const auto=/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
 if(auto){mode.textContent='Your completed application will be sent through Formspree for review. Review the applicant privacy information before submitting.';submit.textContent='Submit expression of interest →';}
 const urlOK=(s)=>{try{let u=new URL(s);return ['https:','http:'].includes(u.protocol)&&!!u.hostname&&!u.username&&!u.password;}catch{return false;}};
 const videoOK=(s)=>{try{let u=new URL(s);if(u.protocol!=='https:'||u.username||u.password)return false;let id='';if(u.hostname==='youtu.be')id=u.pathname.slice(1);else if(['youtube.com','www.youtube.com','m.youtube.com'].includes(u.hostname)){if(u.pathname==='/watch')id=u.searchParams.get('v')||'';else if(u.pathname.startsWith('/shorts/'))id=u.pathname.split('/')[2];}return /^[A-Za-z0-9_-]{11}$/.test(id);}catch{return false;}};
 const labels={name:'Full name',email:'Email',university:'University / institution',country:'Country of study',degree:'Degree',year:'Year',duration:'Preferred duration',start:'Proposed start',area:'Research area',count:'Publication count',paper1:'Publication 1',paper2:'Publication 2',profile:'Research profile',contribution:'Individual contribution',interest:'Research interests',video:'Unlisted YouTube presentation',accurate:'Prior experience and accuracy confirmed',mentorship:'Mentorship expectations confirmed',expectations:'No guarantees acknowledged',privacy:'Privacy information acknowledged'};
 form.querySelectorAll('input,textarea,select').forEach(el=>el.addEventListener('input',()=>{el.setCustomValidity('');panel.hidden=true;status.textContent='';}));
 form.addEventListener('submit',async(e)=>{
  e.preventDefault();panel.hidden=true;status.textContent='';
  // Clear custom errors from previous attempts; native validation covers required fields.
  for(const el of form.elements){if(typeof el.setCustomValidity!=='function')continue;el.setCustomValidity('');if(el.required&&['text','textarea','email','url'].includes(el.type)&&!el.value.trim())el.setCustomValidity('Please complete this field.');}
  for(const key of ['paper1','paper2','profile']){const el=form.elements[key];if(el.value.trim()&&!urlOK(el.value.trim()))el.setCustomValidity('Enter a valid HTTP or HTTPS URL.');}
  const v=form.elements.video;if(v.value.trim()&&!videoOK(v.value.trim()))v.setCustomValidity('Enter a direct HTTPS YouTube video link (youtube.com/watch?v=… or youtu.be/…).');
  if(!form.reportValidity()){status.textContent='Please complete all required fields and correct any highlighted errors.';return;}
  const data=new FormData(form);const body='Research internship / mentorship expression of interest\n\n'+Object.entries(labels).map(([k,l])=>`${l}: ${data.get(k)?.toString().trim()||'Not supplied'}`).join('\n\n');
  if(auto){submit.disabled=true;status.textContent='Submitting application…';try{data.set('_subject','Research internship expression of interest');const r=await fetch(endpoint,{method:'POST',headers:{Accept:'application/json'},body:data});if(!r.ok)throw Error('submission failed');status.textContent='Application submitted. Thank you for your interest.';form.reset();}catch{status.textContent='Automatic submission failed. Your details remain in the form; you can send the prepared email instead.';prepare(body);}finally{submit.disabled=false;}}
  else{prepare(body);status.textContent='Application validated. Please review and send the email below.';}
 });
 function prepare(body){draft.value=body;document.getElementById('open-mail').href=`mailto:${recipient}?subject=${encodeURIComponent('Research internship expression of interest')}&body=${encodeURIComponent(body)}`;panel.hidden=false;panel.scrollIntoView({block:'nearest'});}
 document.getElementById('copy-draft').addEventListener('click',async()=>{const msg=document.getElementById('copy-status');try{await navigator.clipboard.writeText(draft.value);msg.textContent='Application copied. Paste it into an email and send when ready.';}catch{draft.focus();draft.select();msg.textContent='Select and copy the highlighted text manually.';}});
})();
