const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const formUrl='assets/application-form.pdf';$$('.form-link').forEach(a=>a.href=formUrl);
const schools=[{id:'nursery',name:'Ummi Abiha Nursery School',phone:'+255659573007',display:'0659 573 007',stage:'nursery'}, {id:'primary',name:'Kibaha (Mpakani) Pre and Primary School',phone:'+255659573006',display:'0659 573 006',stage:'primary'}, {id:'boys',name:'Wali Ul Asr Boys Seminary',phone:'+255659573004',display:'0659 573 004',stage:'secondary'}, {id:'girls',name:'Wali Ul Asr Girls Seminary',phone:'+255659573005',display:'0659 573 005',stage:'secondary'}, {id:'cttc',name:'Coast Teachers Training College',phone:'+255652514312',display:'0652 514 312',stage:'college'}, {id:'a3',name:'A3 Institute of Professional Studies',phone:'+255655573011',display:'0655 573 011',stage:'college'}, {id:'early',name:'Early Childhood Education',phone:'+255655573011',display:'0655 573 011',stage:'college'}];
const stages={nursery:{tag:'EARLY BEGINNINGS',title:'Small steps.<br><em>A world to discover.</em>',image:'nursery.jpg',caption:'Ummi Abiha Nursery School'},primary:{tag:'BUILDING FOUNDATIONS',title:'A little curiosity.<br><em>A lot of possibility.</em>',image:'primary.jpg',caption:'Kibaha (Mpakani) Pre and Primary School'},secondary:{tag:'FINDING YOUR DIRECTION',title:'New questions.<br><em>Growing ambitions.</em>',image:'secondary.png',caption:'Wali Ul Asr Seminary School'},college:{tag:'TAKING THE NEXT STEP',title:'Learn a skill.<br><em>Shape a future.</em>',image:'college.jpg',caption:'WEC college building'}};
const stageDetails = {
  "nursery": {
    "intro": "Ummi Abiha Nursery School offers daycare and KG 1–3.",
    "facts": [
      "Started January 2001",
      "Registered 17 March 2003 (PW.01/7/E.A.001)",
      "76 children (2026)",
      "Head: Anneth Edgar Kivenule"
    ]
  },
  "primary": {
    "intro": "Kibaha (Mpakani) Pre and Primary School offers Grades 1–7, with day and boarding options.",
    "facts": [
      "Established 2003",
      "Registered 2005 (EM.13373)",
      "407 pupils (2026)",
      "Head Teacher: Omari J. Mpore",
      "Motto: “Knowledge Bestows Greatest Honour”"
    ],
    "highlights": [
      "National curriculum with Islamic Religious Education and Qur’anic learning",
      "ICT, sports, gardening and cooking",
      "First Grade 7 class completed in 2008 (52 pupils)"
    ]
  },
  "secondary": {
    "intro": "Wali Ul Asr Seminary School offers Forms I–VI, with A-Level Sciences and Arts.",
    "facts": [
      "Registered in 2001 (S.958) as a girls’ seminary",
      "Co-educational since 2024",
      "379 students (2026)",
      "Headmistress: Mastulah Ahmed"
    ],
    "highlights": [
      "Continuous assessment to support academic progress",
      "Leadership and talent development",
      "A-Level group discussions, practical problem solving and research"
    ]
  },
  "college": {
    "intro": "Coast Teachers Training College offers Early Childhood Education and Diploma (DPEE) programmes.",
    "facts": [
      "Registered 2005 (C.U.61)",
      "74 student teachers (2026)",
      "Head: Fatma Walter Mamkwe"
    ],
    "highlights": [
      "Ranked 9th nationally and 2nd among private colleges in the 2026 Diploma examinations",
      "Student teachers trained to use ICT and AI tools",
      "Guidance and counselling support"
    ]
  }
};
function renderStageDetails(key) {
  const { intro, facts, highlights } = stageDetails[key];
  const list = items => items.map(item => `<li>${item}</li>`).join('');
  return `<p>${intro}</p>
    <div class="school-details">
      <h4>Quick facts</h4><ul>${list(facts)}</ul>
      ${highlights?.length ? `<h4>Highlights</h4><ul>${list(highlights)}</ul>` : ""}
    </div>`;
}
function selectSchool(id){$('#schoolSelect').value=id;$('#visitSchool').value=id;updateAdmissions()}
function showStage(key,focus=false){const s=stages[key];$$('[data-stage]').forEach(b=>{const on=b.dataset.stage===key;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&focus)b.focus()});$('#schoolPanel').setAttribute('aria-labelledby','tab-'+key);$('#schoolPanel').innerHTML=`<div class="school-panel"><div class="school-photo"><img src="assets/${s.image}" alt="${s.caption}"><span>${s.caption}</span></div><div class="school-info"><p class="eyebrow">${s.tag}</p><h3>${s.title}</h3>${renderStageDetails(key)}${key==="college"?'<p>Explore teacher training, early childhood education and A3’s professional study routes. Confirm current courses and entry requirements with the college.</p>':""}<div class="school-options">${schools.filter(x=>x.stage===key).map(x=>`<button data-school="${x.id}">${x.name}<span>→</span></button>`).join('')}</div><a class="textlink" href="#admissions">See how to join →</a></div></div>`;selectSchool(schools.find(x=>x.stage===key).id)}
$$('[data-stage]').forEach((b,i)=>{b.onclick=()=>showStage(b.dataset.stage);b.onkeydown=e=>{let next;if(e.key==='ArrowRight')next=(i+1)%4;if(e.key==='ArrowLeft')next=(i+3)%4;if(e.key==='Home')next=0;if(e.key==='End')next=3;if(next!==undefined){e.preventDefault();showStage($$('[data-stage]')[next].dataset.stage,true)}}});document.addEventListener('click',e=>{const b=e.target.closest('[data-school]');if(b){selectSchool(b.dataset.school);location.hash='admissions';$('#admissions').scrollIntoView({behavior:'smooth'})}});
const options=schools.map(s=>`<option value="${s.id}">${s.name}</option>`).join('');$('#schoolSelect').innerHTML=options;$('#visitSchool').innerHTML=options;
function renderAdmissionsContacts(school) {
  if (school.stage === 'secondary') {
    return `<div class="admissions-contact-links">
      <a href="tel:+255659573004">0659 573 004</a>
      <a href="tel:+255659573005">0659 573 005</a>
      <a href="mailto:education@wipahs.com">education@wipahs.com</a>
    </div>`;
  }
  const link = `<a href="tel:${school.phone}">${school.display} →</a>`;
  if (school.stage !== 'college') return link;
  const source = school.id === 'early'
    ? 'College enquiry number from the published application form.'
    : 'Contact published on WEC’s contact page.';
  return `${link}<p>${source} Confirm current arrangements with the team.</p>`;
}
const checkedBySchool={};function updateAdmissions(){const s=schools.find(x=>x.id===$('#schoolSelect').value);$('#contactCard').innerHTML=`<div class="contact-card"><small>YOUR ADMISSIONS CONTACT</small>${renderAdmissionsContacts(s)}</div>`;let checklist=['Passport photographs','Birth certificate copy','Academic records or transfer documents','Review the remaining requirements in the official form'];if(s.stage==='nursery')checklist=['Passport photographs','Birth certificate copy','Immunisation record copy','Review the remaining requirements in the official form'];if(s.stage==='college')checklist=['Passport photographs','Birth certificate copy','Relevant certificates and academic records','Review the remaining requirements in the official form'];const state=checkedBySchool[s.id]||new Set();checkedBySchool[s.id]=state;$('#checkItems').innerHTML=checklist.map((x,i)=>`<label><input type="checkbox" data-check="${i}" ${state.has(i)?'checked':''}> <span>${x}</span></label>`).join('');updateCount();$$('[data-check]').forEach(c=>c.onchange=()=>{if(c.checked)state.add(Number(c.dataset.check));else state.delete(Number(c.dataset.check));updateCount()});$('#visitSchool').value=s.id}function updateCount(){$('#checkCount').textContent=`${$$('[data-check]:checked').length} / 4 READY`}$('#schoolSelect').onchange=updateAdmissions;showStage('nursery');
const facilities=[{title:'Technology & library',image:'library.png',alt:'WEC Technology Center and Library',description:'Explore WEC’s listed technology and library facilities. Ask your school about student access and available resources.'},{title:'Primary accommodation',image:'dorms.png',alt:'WEC primary dormitory building',description:'WEC lists primary dormitories for boys and girls. Discuss boarding, supervision and current availability with admissions.'},{title:'Secondary school',image:'secondary.png',alt:'Wali Ul Asr Secondary School building',description:'Take a look at the secondary school environment and connect with the boys’ or girls’ admissions team.'},{title:'Al Hujjat Prayer Hall',image:'hall.png',alt:'Al Hujjat Prayer Hall at WEC',description:'The prayer hall is one of the spaces featured on WEC’s campus. Ask about school life and daily arrangements during a visit.'}];let facilityIndex=0;function showFacility(i){facilityIndex=i;$('#campusImage').src='assets/'+facilities[i].image;$('#campusImage').alt=facilities[i].alt;$('#campusCounter').textContent=`0${i+1} / 04`;$('#campusList').innerHTML=facilities.map((f,j)=>`<button class="campus-item ${j===i?'active':''}" data-facility="${j}" aria-expanded="${j===i}"><span class="item-title"><small>0${j+1}</small>${f.title}<i>${j===i?'−':'+'}</i></span><span class="item-description">${f.description}</span></button>`).join('');$$('[data-facility]').forEach(b=>b.onclick=()=>showFacility(Number(b.dataset.facility)))}showFacility(0);
const journal=[{image:'wec.png',caption:'WEC pupils'},{image:'purpose.png',caption:'WEC school community'},{image:'nursery.jpg',caption:'Ummi Abiha Nursery School'},{image:'primary.jpg',caption:'Kibaha (Mpakani) Pre and Primary School'},{image:'college.jpg',caption:'WEC college building'},...facilities.map(f=>({image:f.image,caption:f.alt}))];let photoIndex=0;function openPhoto(image,caption){photoIndex=Math.max(0,journal.findIndex(p=>p.image===image));$('#largePhoto').src='assets/'+image;$('#largePhoto').alt=caption;$('#largeCaption').textContent=caption+' · WEC official photo archive';if(!$('#photoDialog').open)$('#photoDialog').showModal()}$('#expandCampus').onclick=()=>openPhoto(facilities[facilityIndex].image,facilities[facilityIndex].alt);$$('[data-photo]').forEach(b=>b.onclick=()=>openPhoto(b.dataset.photo,b.dataset.caption));$('#photoPrev').onclick=()=>{const p=journal[(photoIndex+journal.length-1)%journal.length];openPhoto(p.image,p.caption)};$('#photoNext').onclick=()=>{const p=journal[(photoIndex+1)%journal.length];openPhoto(p.image,p.caption)};
const journalGrid = $('#journalGrid');
$('#openGallery').onclick = () => {
  if (!journalGrid.children.length) {
    journalGrid.innerHTML = journal.map(photo => `
      <button type="button" data-journal="${photo.image}">
        <img src="assets/${photo.image}" alt="${photo.caption}" decoding="async">
        <span>${photo.caption} →</span>
      </button>
    `).join('');
    journalGrid.querySelectorAll('[data-journal]').forEach((button, index) => {
      button.onclick = () => openPhoto(journal[index].image, journal[index].caption);
    });
  }
  $('#galleryDialog').showModal();
};
$$('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));document.addEventListener('keydown',e=>{if($('#photoDialog').open){if(e.key==='ArrowRight')$('#photoNext').click();if(e.key==='ArrowLeft')$('#photoPrev').click()}});
const date=new Date();const minDate=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Dar_es_Salaam',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);$('#visitDate').min=minDate;$$('.visit-open').forEach(b=>b.onclick=()=>{$('#visitResult').innerHTML='';$('#visitDialog').showModal()});$('#planVisit').onclick=()=>{const s=schools.find(x=>x.id===$('#visitSchool').value),d=$('#visitDate');if(!d.value||d.value<minDate){d.setCustomValidity('Choose today or a future date.');d.reportValidity();return}d.setCustomValidity('');const day=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric'}).format(new Date(d.value+'T12:00:00'));$('#visitResult').innerHTML=`<strong>Your proposed visit</strong><p>${s.name}<br>${day}<br><a href="tel:${s.phone}">Call ${s.display} to arrange your visit →</a></p><p>No request has been sent. Your visit is subject to school confirmation.</p>`};$('#visitDate').oninput=()=>$('#visitDate').setCustomValidity('');
const renovationGift = $('#renovationGift');
renovationGift?.addEventListener('submit', () => {
  const amount = Number($('#renovationAmount').value).toFixed(2);
  renovationGift.elements.namedItem('text').value =
    `Salaam, I would like to give USD ${amount} to WEC Schools renovations. Please share the payment details.`;
});
$('.menu').onclick=()=>{const open=$('nav').classList.toggle('open');$('.menu').setAttribute('aria-expanded',String(open))};$$('nav a').forEach(a=>a.onclick=()=>{$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')});
