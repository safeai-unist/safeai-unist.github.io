const {home, professor, members:memberGroups, projects, publications, courses, memories}=window.LAB_DATA;
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e=escapeHTML;
const heading=(name,desc='')=>`<div class="mast"><canvas aria-hidden="true"></canvas><div class="section-label">UNIST Safe AI Lab</div><h1 class="page-heading" tabindex="-1">${name}</h1></div><div class="page">${desc?`<p class="lead">${desc}</p>`:''}`;

// Official publication pages and author repositories. Add further links here,
// or add paperUrl / githubUrl to an entry in content.js (those take precedence).
const publicationResources = {
  "MIG-COW: Transferable Adversarial Attacks on Deepfake Detectors via Gradient Decomposition": {
    "paperUrl": "https://dl.acm.org/doi/abs/10.1145/3746027.3761986"
  },
  "Fair Sampling in Diffusion Models through Switching Mechanism": {
    "paperUrl": "https://ojs.aaai.org/index.php/AAAI/article/view/30202"
  },
  "Proactive Defense Benchmark against Deepfake Generation": {
    "paperUrl": "https://icml.cc/virtual/2026/poster/62016",
    "githubUrl": "https://github.com/proactivedefensebenchmark/proactivedefensebenchmark"
  },
  "Privacy-Preserving Embedding via Look-up Table Evaluation with Homomorphic Encryption": {
    "paperUrl": "https://proceedings.mlr.press/v235/kim24ab.html"
  },
  "Fairness Audit of Machine Learning Models with Confidential Computing": {
    "paperUrl": "https://doi.org/10.1145/3485447.3512244"
  },
  "Lipschitz-Certifiable Training with a Tight Outer Bound": {
    "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2020/hash/c46482dd5d39742f0bfd417b492d0e8e-Abstract.html",
    "githubUrl": "https://github.com/sungyoon-lee/bcp"
  },
  "LogoGate: Object-Aware Logo-Exposure Backdoor Attack for Text-to-Image Models": {
    "paperUrl": "https://doi.org/10.1145/3799682.3840667"
  },
  "Seq2Synth: Benchmarking Temporal Fidelity in Synthetic Sequential Tabular Data": {
    "paperUrl": "https://doi.org/10.1145/3799682.3841108"
  },
  "Unlearning's Blind Spots: Over-Unlearning and Prototypical Relearning Attack": {
    "paperUrl": "https://arxiv.org/abs/2506.01318"
  },
  "Multi-modal guided super-resolution thermal imaging for coal pile monitoring": {
    "paperUrl": "https://doi.org/10.1016/j.jestch.2026.102312"
  },
  "MER-SoLa: Confusion-based soft labeling for Multimodal Emotion Recognition": {
    "paperUrl": "https://doi.org/10.1145/3746270.3760220"
  },
  "Verifiable computation over encrypted data via MPC-in-the-head zero-knowledge proofs": {
    "paperUrl": "https://doi.org/10.1007/s10207-024-00941-w"
  },
  "Privacy-preserving Inference Resistant to Model Extraction Attacks": {
    "paperUrl": "https://doi.org/10.1016/j.eswa.2024.124830"
  },
  "Efficient Privacy-Preserving Counting Method with Homomorphic Encryption": {
    "paperUrl": "https://doi.org/10.1007/978-981-96-5566-3_7"
  },
  "The SaTML'24 CNN Interpretability Competition: New Innovations for Concept-Level Interpretability": {
    "paperUrl": "https://arxiv.org/abs/2404.02949"
  },
  "Efficient Differentially Private Kernel Support Vector Classifier for Multi-class Classification": {
    "paperUrl": "https://doi.org/10.1016/j.ins.2022.10.075"
  },
  "Privacy-preserving Fair Learning of Support Vector Machine with Homomorphic Encryption": {
    "paperUrl": "https://doi.org/10.1145/3485447.3512252"
  },
  "Efficient homomorphic encryption framework for privacy-preserving regression": {
    "paperUrl": "https://doi.org/10.1007/s10489-022-04015-z"
  },
  "Efficient Generation of Program Execution Hash": {
    "paperUrl": "https://doi.org/10.1109/ACCESS.2022.3181283"
  },
  "Stability Analysis of Denoising Autoencoder based on Dynamical Projection System": {
    "paperUrl": "https://doi.org/10.1109/TKDE.2020.3010277"
  },
  "Privacy-Preserving Evaluation for Support Vector Clustering": {
    "paperUrl": "https://doi.org/10.1049/ell2.12047"
  },
  "HE-Friendly Algorithm for Privacy-Preserving SVM Training": {
    "paperUrl": "https://doi.org/10.1109/ACCESS.2020.2981818"
  },
  "Semi-supervised Distributed Representation of documents for Sentiment Analysis": {
    "paperUrl": "https://doi.org/10.1016/j.neunet.2019.08.001"
  },
  "Privacy- Preserving Support Vector Machine with Fully-Homomorphic Encryption": {
    "paperUrl": "https://ceur-ws.org/Vol-2301/paper_35.pdf"
  },
  "Loss-driven Ensemble Deep Learning for Online Time Series Analysis": {
    "paperUrl": "https://www.mdpi.com/2071-1050/11/12/3489"
  },
  "Learning of indiscriminate distributions of document embeddings for domain adaptation": {
    "paperUrl": "https://doi.org/10.3233/IDA-184131"
  },
  "Learning Representative Exemplars Using Gaussian Process Regression": {
    "paperUrl": "https://doi.org/10.1016/j.patcog.2017.09.002"
  },
  "Defensive denoising methods against adversarial attack": {
    "paperUrl": "https://www.kdd.org/kdd2018/files/deep-learning-day/DLDay18_paper_33.pdf"
  },
  "Information-based Boundary Equilibrium Generative Adversarial Networks with Interpretable Representation Learning": {
    "paperUrl": "https://doi.org/10.1155/2018/6465949"
  },
  "Instance Weighting Domain Adaptation Using Distance Kernel": {
    "paperUrl": "https://doi.org/10.7232/iems.2018.17.2.334"
  },
  "Inductive ensemble clustering using kernel support matching": {
    "paperUrl": "https://doi.org/10.1049/el.2017.2159"
  },
  "Predicting Market Impact Costs Using Nonparametric Machine Learning Models": {
    "paperUrl": "https://doi.org/10.1371/journal.pone.0150243"
  },
  "Secure Training Support Vector Machine with Partial Sensitive Part": {
    "paperUrl": "https://doi.org/10.9708/jksci.2021.26.04.001"
  },
  "An Efficient Deep Learning Ensemble Using a Distribution of Label Embedding": {
    "paperUrl": "https://doi.org/10.9708/jksci.2021.26.01.027"
  }
};
function resourceURL(value){try{const url=new URL(value);return ['https:','http:'].includes(url.protocol)?url.href:''}catch{return ''}}
function publicationLinks(p){const saved=publicationResources[p.title]||{};const links=[['Paper',p.paperUrl??saved.paperUrl],['GitHub',p.githubUrl??saved.githubUrl]].map(([label,url])=>{const href=resourceURL(url);return href?`<a class="pub-resource" href="${e(href)}" target="_blank" rel="noopener noreferrer" aria-label="${label}: ${e(p.title)} (opens in a new tab)">${label} <span aria-hidden="true">↗</span></a>`:''}).join('');return links?`<div class="pub-resources">${links}</div>`:''}
const publicationLinkStyles=`<style>.author-dagger{font-size:.7em;line-height:0;vertical-align:super;margin-left:.04em}.pub-resources{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px}.pub-resource{display:inline-flex;align-items:center;gap:10px;padding:6px 12px;border:1px solid #b9cdcf;border-radius:6px;color:#076b75;background:#f1f7f7;font-size:13px;font-weight:600;text-decoration:none}.pub-resource:hover{background:#dceeee}.pub-resource:focus-visible,.research-paper-title:focus-visible{outline:2px solid #087f8c;outline-offset:4px}.research-paper-title{font:inherit;color:inherit;text-align:left;background:none;border:0;padding:0;cursor:pointer;line-height:1.6}.research-paper-title:hover{text-decoration:underline;color:var(--topic)}.research-paper-title span{white-space:nowrap}</style>`;
let pendingPublicationTitle='';
document.addEventListener('click',event=>{const button=event.target.closest('[data-publication-title]');if(!button)return;pendingPublicationTitle=button.dataset.publicationTitle;if(location.hash==='#publications')route();else location.hash='publications'});

// Research page content. Edit descriptions and related publication titles below.
const researchTopics = [
  {id:'privacy',shortTitle:'Privacy',intro:'How can we use sensitive data without unnecessarily exposing the people and organizations behind it? We study learning and inference methods that integrate privacy and security into the computational process.',detail:'Our interests include homomorphic encryption, secure computation, and differential privacy. We examine how these approaches interact with model design, computational efficiency, and the information revealed by model outputs. Privacy is considered across the workflow, from training and representation learning to inference and statistical analysis.',color:'#087f8c',label:'01 / PRIVACY',title:'Privacy-Preserving ML',tagline:'Learn from data. Protect what is sensitive.',question:"How can models learn from sensitive data without exposing personal records?",methods:[
    ["Encrypted computation","Use homomorphic encryption or secure computation to analyze data without exposing individual inputs."],
    ["Differential privacy","Limit what a model or statistic can reveal about any one person."],
    ["Federated learning","Train a shared model while each organization keeps its raw data on site."],
    ["Machine unlearning","Reduce the influence of deleted records on a trained model."]
  ]},
  {id:'fairness',shortTitle:'Fairness',intro:'An accurate model can still behave differently across populations. We study how to examine these differences and how fairness requirements can be evaluated alongside privacy and security constraints.',detail:'Our work connects fairness-aware learning with verification and certification. Rather than relying only on a single aggregate score, we consider the choice of fairness criteria, the data used for evaluation, and the assumptions behind an assessment. A central question is how to audit models while protecting confidential information.',color:'#6953ab',label:'02 / FAIRNESS',title:'Fairness-Aware ML',tagline:'Examine who benefits—and who is left behind.',question:"How can we narrow gaps in error rates across groups?",methods:[
    ["Fairness verification","Check whether differences in error rates stay within a chosen limit."],
    ["Confidential auditing","Compare outcomes while protecting sensitive attributes and model parameters."],
    ["Fair learning","Adjust training to reduce disparities and measure the effect on accuracy."]
  ]},
  {id:'security',shortTitle:'Security',intro:'Machine learning systems can be attacked through their inputs, training data, and interfaces. We investigate these vulnerabilities to better understand when models fail and how defenses should be evaluated.',detail:'Research interests include adversarial attacks, poisoning and backdoor attacks, model extraction, and the security of generative models. We consider the attacker’s capabilities and objectives, how attacks transfer between settings, and whether a defense remains effective under meaningful changes to the threat model.',color:'#b85c34',label:'03 / SECURITY',title:'Security-Enhanced ML',tagline:'Understand attacks. Build stronger defenses.',question:"How can we detect and prevent attacks on machine learning models?",methods:[
    ["Robustness and backdoors","Test how small input changes or hidden triggers affect predictions."],
    ["Model extraction","Measure how much of a model’s behavior its predictions reveal."],
    ["Generative model security","Test whether detectors can identify manipulated images from different generators."]
  ]},
  {id:'learning',shortTitle:'Statistical Learning',intro:'Models often encounter data that differs from the data used to develop them. We study representations and learning methods that help us reason about these changes and make better use of information across domains.',detail:'Our interests include deep representation learning, transfer learning, and statistical analysis. We explore how the structure of a learned representation relates to the task and data distribution, and how information from one domain can support learning in another. These questions connect statistical foundations with the broader goal of reliable AI.',color:'#26764d',label:'04 / LEARNING',title:'Statistical Learning',tagline:'Understand representations across changing data.',question:"Which patterns remain useful when the task or data changes?",methods:[
    ["Representation learning","Identify features that capture meaningful patterns in the data."],
    ["Transfer learning","Reuse knowledge from one task to learn another with fewer labeled examples."],
    ["Domain adaptation","Adjust a model to handle data from a new setting, such as a different hospital."]
  ]}
];
// Add topics: ['privacy', 'security'] to publications in content.js.
// The archive and Related Work share these topic IDs.
// Newest year first; publications listed earlier win ties within the same year.
function relatedPublications(topic) {
  return publications
    .filter(p => p.topics?.includes(topic.id))
    .sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0))
    .slice(0, 3);
}
function researchFigure(t){return `<svg viewBox="0 0 320 128" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="15" y="32" width="72" height="65" rx="12" opacity=".4"/><rect x="124" y="20" width="72" height="89" rx="12"/><rect x="233" y="32" width="72" height="65" rx="12" opacity=".4"/><path d="M88 64h34m75 0h34"/><path d="m116 59 6 5-6 5m109-10 6 5-6 5"/></g>${t.id==='privacy'?'<g fill="currentColor"><circle cx="39" cy="54" r="4"/><circle cx="62" cy="54" r="4"/><circle cx="39" cy="75" r="4"/><circle cx="62" cy="75" r="4"/></g><g fill="none" stroke="currentColor" stroke-width="2"><rect x="144" y="57" width="32" height="25" rx="4"/><path d="M149 57V47a11 11 0 0 1 22 0v10m-11 12v7M249 65l12 10 26-28"/></g>':t.id==='fairness'?'<g stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M36 53h30M36 76h30M144 54h32M144 76h32M253 54h32M253 76h32"/></g>':t.id==='security'?'<g fill="none" stroke="currentColor" stroke-width="2"><path d="m37 49 27 30m0-30L37 79M160 38l22 8v21q0 16-22 26-22-10-22-26V46Z M149 65l8 8 15-19 M249 65l12 10 26-28"/></g>':'<g fill="currentColor"><circle cx="35" cy="52" r="4"/><circle cx="52" cy="80" r="4"/><circle cx="68" cy="62" r="4"/><circle cx="148" cy="48" r="5"/><circle cx="174" cy="61" r="5"/><circle cx="148" cy="83" r="5"/><circle cx="252" cy="55" r="4"/><circle cx="275" cy="72" r="4"/><circle cx="283" cy="47" r="4"/></g><path d="m148 48 26 13-26 22Z" fill="none" stroke="currentColor"/>'}</svg>`}
function researchHeading(projects=false,topic){
  const tabs=[['research','Research Topic'],['projects','Research Projects']]
  const current=projects?1:0
  return heading('Research').replace('<div class="page">',`
    <div class="area-tabs" role="navigation" aria-label="Research">
      ${tabs.map(([route,name],i)=>`<a href="#${route}" ${i===current?'aria-current="page"':''}>${name}</a>`).join('')}
    </div>
    <div class="page area-page${topic?' topic-detail':''}">${topic?'<a class="text-link topic-back" href="#research">← All research topics</a>':''}
    <h2 class="area-title">${topic?e(topic.title):tabs[current][1]}</h2>`)
}
const methodIcons = {
  'Encrypted computation': '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2"/><circle cx="12" cy="14.5" r=".8"/>',
  'Differential privacy': '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.4" stroke-dasharray="1 3.27"/><path d="M12 12h.1"/>',
  'Federated learning': '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18.5" r="2.5"/><circle cx="19" cy="18.5" r="2.5"/><path d="M12 7.5V11m-5 6 5-4 5 4"/><circle cx="12" cy="12" r="1.5"/>',
  'Machine unlearning': '<path d="M3 10a9 9 0 1 1 1.5 7M3 4v6h6M9 14h6"/>',
  'Fairness verification': '<path d="M12 3v18m-5 0h10M3 7l9-2 9 2M5 7l-3 7a3.5 3.5 0 0 0 6 0L5 7Zm14 0-3 7a3.5 3.5 0 0 0 6 0l-3-7ZM2 14h6m8 0h6"/>',
  'Confidential auditing': '<circle cx="10" cy="10" r="7.5"/><path d="m16 16 5 5M7 10l2 2 4-4"/>',
  'Fair learning': '<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
  'Robustness and backdoors': '<path d="M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5L12 2Zm-4 10 3 3 5-6"/>',
  'Model extraction': '<path d="m3 7 8-4 8 4-8 4-8-4Zm0 0v10l8 4v-10m8-4v4m-5 5h8m-3-3 3 3-3 3"/>',
  'Generative model security': '<path d="M12 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6M3 17l5-5 4 4 3-3 6 6M18 2q0 5-5 5 5 0 5 5 0-5 5-5-5 0-5-5Z"/><circle cx="8" cy="8" r="1"/>',
  'Representation learning': '<path d="m12 2 10 5-10 5L2 7l10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5"/>',
  'Transfer learning': '<path d="M3 7h17l-4-4m4 4-4 4m5 6H4l4 4m-4-4 4-4"/>',
  'Domain adaptation': '<circle cx="9" cy="12" r="7"/><circle cx="15" cy="12" r="7" stroke-dasharray="2.4 2"/>'
};
function methodIcon(name){
  const shape=methodIcons[name];
  return shape ? `<svg class="method-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>` : '';
}

function renderResearch(t){
  if(t) return researchHeading(false,t)+publicationLinkStyles+`
    <article class="research-body topic-page" style="--topic:${t.color}">
      <p class="topic-lead">${e(t.question)}</p>
      <h3>Research Methods</h3>
      <dl class="research-methods">
        ${t.methods.map(([name,description])=>`<div><dt>${methodIcon(name)}${e(name)}</dt><dd>${e(description)}</dd></div>`).join('')}
      </dl>
      <section class="year-group related-work">
        <h3>Related Work</h3>
        ${relatedPublications(t).map(p=>publicationRow(p,true)).join('')}
      </section>
      <a class="text-link" href="#publications" style="margin-top:20px">View publications ↗</a>
    </article>
    <a class="text-link topic-return" href="#research">← All research topics</a>
  </div>`
  return researchHeading()+`
    <p class="area-count">Total <strong>${researchTopics.length}</strong></p>
    ${researchTopics.map(t=>`
      <a class="area-row" id="research-${t.id}" href="#research/${t.id}">
        <span class="area-photo" aria-hidden="true"></span>
        <span class="area-copy">
          <span class="area-name" role="heading" aria-level="3">${e(t.title)}</span>
          <span>${e(t.intro)}</span>
          <span>${e(t.detail)}</span>
          <span class="area-action">Research methods &amp; related work →</span>
        </span>
      </a>`).join('')}</div>`
}

function peopleHeading(active){
  return heading('People').replace('<div class="page">',`
    <div class="area-tabs" role="navigation" aria-label="People">
      ${['Professor','Members','Alumni'].map(label=>`<a href="#${label.toLowerCase()}" ${active===label?'aria-current="page"':''}>${label}</a>`).join('')}
    </div><div class="page people-page">`);
}

function renderProfessor(){
  return peopleHeading('Professor')+`
    <section class="faculty">
      <img src="${e(professor.photo)}" alt="${e(professor.name)}" width="244" height="358">
      <div>
        <span class="faculty-role">${e(professor.role)}</span>
        <h2>${e(professor.name)}</h2>
        <p>Department of Industrial Engineering, UNIST</p>
        <div class="faculty-contact">
          <a href="mailto:${e(professor.email)}">${e(professor.email)}</a>
        </div>
        <a class="directions" href="${e(professor.website)}" target="_blank" rel="noopener">Personal website ↗</a>
      </div>
    </section>
    <section class="people-section"><h2>Biography</h2><div>${professor.bio.map(p=>`<p>${e(p)}</p>`).join('')}</div></section>
    <section class="people-section"><h2>Research</h2><div><p>Secure and stable machine learning, including stability analysis, adversarially robust training, and privacy-preserving learning through encryption. Other interests include unsupervised transfer learning and secure analytics for fair machine learning.</p><div class="research-tags"><span class="badge">Privacy-Preserving ML</span><span class="badge">Adversarial Robustness</span><span class="badge">Fair Machine Learning</span></div></div></section>
    <section class="people-section"><h2>Education</h2><div><p><strong>Ph.D., Industrial Engineering</strong><br>Seoul National University · February 2018</p><p>Thesis: Density-based Representation Learning with Applications to Sentiment Analysis and Domain Adaptation</p><p><strong>B.S., Industrial Engineering</strong><br>Seoul National University · February 2013</p></div></section>
    <section class="people-section"><h2>Experience</h2><div><p><strong>Assistant Professor · UNIST</strong><br>Department of Industrial Engineering · March 2023 – Present</p><p><strong>Assistant Professor · Sungshin Women’s University</strong><br>Department of Convergence Security Engineering · September 2019 – February 2023</p><p><strong>Researcher · Seoul National University</strong><br>Industrial and Mathematical Data Analytics Research Center · March 2018 – August 2019</p><p><strong>Visiting Scholar · UCLA</strong><br>Institute for Pure and Applied Mathematics · September – December 2018</p></div></section>
  </div>`;
}

function renderMembers(){
  const roles={'M.S-Ph.D combined':'Integrated M.S.–Ph.D.','M.S':'M.S.'};
  const cards=memberGroups.filter(g=>g.title!=='Alumni').flatMap(group=>group.people.map(m=>`
    <article class="person-card">
      <div class="person-roles"><span class="person-role">${e(m.role||roles[group.title]||group.title)}</span>${m.labRole?` <span class="lab-role">${e(m.labRole)}</span>`:""}</div>
      ${m.photo?`<img src="${e(m.photo)}" alt="${e(m.name)}" loading="lazy">`:
        `<span class="person-initials" aria-hidden="true">${e(m.name.split(' ').map(s=>s[0]).join(''))}</span>`}
      <h2>${e(m.name)}</h2>
      <span class="person-period">${e(m.period)}</span>
      ${m.interest?`<p>${e(m.interest)}</p>`:''}
      ${m.email?`<a href="mailto:${e(m.email)}">${e(m.email)} ↗</a>`:''}
    </article>`));
  return peopleHeading('Members')+`<section class="people-cards" aria-label="Lab members">${cards.join('')}</section>
  </div>`;
}

function renderAlumni(){
  const alumni=memberGroups.filter(g=>g.title==='Alumni').flatMap(g=>g.people);
  return peopleHeading('Alumni')+`<section class="alumni-section" aria-labelledby="alumni-title">
      <h2 id="alumni-title">Alumni</h2>
      <div class="alumni-grid">${alumni.map(m=>`
        <article class="alumni-card">
          ${m.photo?`<img src="${e(m.photo)}" alt="" loading="lazy">`:`<span aria-hidden="true">${e(m.name.split(' ').map(s=>s[0]).join(''))}</span>`}
          <div><h3>${e(m.name)}</h3><span class="person-period">${e(m.period)}</span>
            ${m.interest?`<p>${e(m.interest)}</p>`:''}
            ${m.email?`<a href="mailto:${e(m.email)}">${e(m.email)} ↗</a>`:''}
          </div>
        </article>`).join('')}</div>
    </section></div>`;
}

const archive=[...publications].sort((a,b)=>b.year-a.year);
const years=[...new Set(archive.map(p=>p.year))];
function publicationTopics(p){
  return researchTopics.filter(t=>p.topics?.includes(t.id)).map(t=>
    `<a class="paper-topic" href="#research/${t.id}" style="--topic:${t.color}">${t.shortTitle}</a>`
  ).join('');
}
function topicFilters(){
  return `<div class="topic-filters" role="group" aria-label="Research topic">
    <button data-topic="" aria-pressed="true">All topics <span>${archive.length}</span></button>
    ${researchTopics.map(t=>`<button data-topic="${t.id}" style="--topic:${t.color}" aria-pressed="false">
      ${methodIcon(t.methods[0][0])}${t.shortTitle}<span>${archive.filter(p=>p.topics?.includes(t.id)).length}</span>
    </button>`).join('')}
  </div>`;
}
function publicationRow(p,related=false){
  return `<article class="publication">
      <div>${related
        ? `<h4><button type="button" class="research-paper-title" data-publication-title="${e(p.title)}">${e(p.title)}<span aria-hidden="true">↗</span></button></h4>`
        : `<h3>${e(p.title)}</h3>`}<p>${e(p.authors).replaceAll('Saerom Park','<strong>Saerom Park</strong>').replaceAll('Yugyeong Choi','<strong>Yugyeong Choi</strong>').replaceAll('Jieun Yun','<strong>Jieun Yun</strong>').replaceAll('Joonhyuk Baek','<strong>Joonhyuk Baek</strong>').replaceAll('Kiwan Kwon','<strong>Kiwan Kwon</strong>').replaceAll('Hojin Lee','<strong>Hojin Lee</strong>').replaceAll('Jaeyun Kim','<strong>Jaeyun Kim</strong>').replaceAll('Yeseong Jung','<strong>Yeseong Jung</strong>').replaceAll('Wonjune Seo','<strong>Wonjune Seo</strong>').replaceAll('Sangah Park','<strong>Sangah Park</strong>').replaceAll('†','<sup class="author-dagger">†</sup>')}</p>
      <div class="pubmeta">${related && p.year ? `<time>${e(String(p.year))}</time>` : ''}<span>${e(p.venue)}</span>${related?'':publicationTopics(p)}</div>
      ${publicationLinks(p)}</div></article>`;
}
function homeSections(){
  return `<section class="home-research">
    <div class="section-label">Research</div><h2 class="home-title">Research Areas</h2>
    <div class="areas">${researchTopics.map((t,i)=>`<a href="#research/${t.id}">
      ${researchFigure(t)}<h3>${e(t.title)}</h3><small>Theme #${i+1}</small>
      <div class="area-more">${e(t.tagline)}<b>Read more →</b></div></a>`).join('')}</div>
  </section>
  <section class="home-contact">
    <h2 class="home-title">Contact</h2>
    <div class="visit-grid"><div><dl>
      <dt>Address</dt><dd>Building 114, 50, UNIST-gil, Ulsan, Republic of Korea</dd>
      <dt>Email</dt><dd><a href="mailto:srompark@unist.ac.kr">srompark@unist.ac.kr</a></dd>
    </dl>
    </div>
    <iframe title="UNIST Business Administration Building (Building 114)" loading="lazy" src="https://www.google.com/maps?cid=5876543110773713342&z=18&output=embed" allowfullscreen></iframe></div>
  </section><button type="button" class="return-top" aria-label="Back to top">↑</button>`;
}
function archivePage(){
  return heading('Publications')+publicationLinkStyles+`
    <div class="pub-tabs" role="group" aria-label="Publication type">
      ${['All','Journal','Conference'].map(t=>`<button data-kind="${t==='All'?'':t}" aria-pressed="${t==='All'}">${t}</button>`).join('')}
    </div>
    <div class="archive-controls">
      <h2>Publication archive</h2>
      ${topicFilters()}
      <div class="year-list" role="group" aria-label="Publication year">
        ${['All',...years].map(y=>`<button data-year="${y==='All'?'':y}" aria-pressed="${y==='All'}">${y}</button>`).join('')}
      </div>
      <div class="filters"><label>Search publications<input id="search" type="search" placeholder="Author, title or venue"></label>
        <div class="scope-filter"><span id="scope-label">Scope</span>
          <div class="scope-options" role="group" aria-labelledby="scope-label">
            ${['All','International','Domestic'].map(scope=>`<button type="button" data-scope="${scope==='All'?'':scope}" aria-pressed="${scope==='All'}">${scope}</button>`).join('')}
          </div>
        </div>
      </div>
      <div class="resultbar" aria-live="polite">Results <strong id="count"></strong></div>
    </div><div id="pubresults"></div></div>`;
}

const pages={
home:()=>`<section class="hero"><canvas aria-hidden="true"></canvas><div class="hero-content"><h1>${e(home.titleFirstLine)} <span>${e(home.titleSecondLine).replace(/^Safe AI\b/,'<em>Safe</em> <em>AI</em>')}</span></h1><p>${e(home.subtitle).replaceAll('\n',' <br>')}</p></div><button class="scroll" type="button">Scroll down <span>↓</span></button></section><section class="home-intro"><div><h2 class="home-title">About</h2><h3>${e(home.introTitle).replaceAll('\n','<br>')}</h3><p>${e(home.introText)}</p><a class="text-link" href="#research">${e(home.researchLinkText)}</a></div>${home.bannerImage?`<img class="hero-image" src="${e(home.bannerImage)}" alt="${e(home.bannerAlt)}" style="object-position:${e(home.bannerPosition||'center center')}">`:''}</section>${homeSections()}`,
professor:renderProfessor,
members:renderMembers,
alumni:renderAlumni,
research:renderResearch,
projects:()=>researchHeading(true)+`
  <div class="project-tabs" role="group" aria-label="Project status">
    ${['All','Ongoing','Completed'].map(status=>`<button type="button" aria-pressed="${status==='All'}" data-status="${status}">${status}</button>`).join('')}
  </div>
  <p class="project-count" id="project-count" aria-live="polite"></p>
  <div id="project-results"></div></div>`,
publications:archivePage,
courses:renderCourses,
memories:renderMemories
};
function renderProjects(status='All'){
  const items=projects.filter(p=>status==='All'||p.status===status);
  document.querySelectorAll('.project-tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.status===status)));
  document.querySelector('#project-count').textContent=`${items.length} project${items.length===1?'':'s'}`;
  document.querySelector('#project-results').innerHTML=items.map(p=>{
    const parts=(p.description||'').split(' · ');
    const role=parts.pop(), sponsor=parts.join(' · ');
    return `<article class="project-card">
      ${p.image?`<img src="${e(p.image)}" alt="" width="508" height="252" loading="lazy">`:''}
      <span class="project-state" data-state="${e(p.status)}">${e(p.status)}</span>
      <h3>${e(p.title)}</h3>
      <dl>
        <dt>Period</dt><dd>${e(p.period)}</dd>
        ${sponsor?`<dt>Sponsor</dt><dd>${e(sponsor)}</dd>`:''}
        ${role?`<dt>Role</dt><dd>${e(role)}</dd>`:''}
      </dl>
    </article>`
  }).join('');
}
function renderPubs(){
  const q=document.querySelector('#search').value.trim().toLowerCase();
  const topic=document.querySelector('[data-topic][aria-pressed="true"]').dataset.topic;
  const scope=document.querySelector('[data-scope][aria-pressed="true"]').dataset.scope;
  const kind=document.querySelector('[data-kind][aria-pressed="true"]').dataset.kind;
  const year=document.querySelector('[data-year][aria-pressed="true"]').dataset.year;
  const matches=archive.filter(p=>(!topic||p.topics?.includes(topic))&&(!kind||kind===p.type)&&(!scope||scope===p.scope)&&
    `${p.title} ${p.authors} ${p.venue}`.toLowerCase().includes(q));
  document.querySelectorAll('[data-year]').forEach(b=>{
    b.disabled=!!b.dataset.year && !matches.some(p=>p.year===Number(b.dataset.year)) && b.dataset.year!==year;
  });
  const result=matches.filter(p=>!year||p.year===Number(year));
  document.querySelector('#count').textContent=result.length;
  const results=document.querySelector('#pubresults');
  const updating=results.childElementCount>0;
  results.querySelectorAll('.reveal').forEach(el=>reveal.unobserve(el));
  results.innerHTML=result.length?years.map(y=>{
    const list=result.filter(p=>p.year===y);
    if(!list.length)return '';
    return `<section class="year-group"><h2>${y}</h2>${list.map(p=>publicationRow(p)).join('')}</section>`;
  }).join(''):'<p class="empty">No matching publications. Try another search or select All.</p>';
  revealPapers(results,updating);
}
function setupArchive(){
  const search=document.querySelector('#search');
  const setActive=b=>b.parentElement.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  const allYears=document.querySelector('[data-year=""]');
  search.value=pendingPublicationTitle;
  pendingPublicationTitle='';
  document.querySelectorAll('[data-kind],[data-year],[data-scope],[data-topic]').forEach(b=>b.onclick=()=>{
    setActive(b);
    if(b.hasAttribute('data-kind'))setActive(allYears);
    renderPubs();
  });
  search.oninput=renderPubs;
  renderPubs();
  if(search.value)document.querySelector('.archive-controls').scrollIntoView();
}
function renderCourses(){
  const seasons={spring:1,summer:2,fall:3,autumn:3,winter:4};
  const entries=courses.map(c=>{
    const [year,season='']=c.term.trim().split(/\s+/);
    const code=c.title.match(/^[A-Z]+\d+(?:\s*&\s*[A-Z]+\d+)*\b/)?.[0]||'';
    return {...c,year,season,code,title:c.title.slice(code.length).trim()};
  }).sort((a,b)=>b.year-a.year||(seasons[b.season.toLowerCase()]||0)-(seasons[a.season.toLowerCase()]||0));
  const levels=['All',...new Set(entries.map(c=>c.level))];
  return heading('Courses')+`
    <div class="course-bar">
      <div class="course-filters" role="group" aria-label="Course level">
        ${levels.map(level=>`<button data-level="${e(level)}" aria-pressed="${level==='All'}">${e(level)}</button>`).join('')}
      </div>
      <span id="course-count" aria-live="polite">${entries.length} offerings</span>
    </div>
    ${[...new Set(entries.map(c=>c.year))].map(year=>`
      <section class="course-year">
        <h2>${e(year)}</h2>
        <div>${entries.filter(c=>c.year===year).map(c=>`
          <article class="course-entry" data-level="${e(c.level)}">
            <div>
              <div class="course-meta">${e(c.season)}${c.code?`<span>${e(c.code)}</span>`:''}</div>
              <h3>${e(c.title)}</h3>
            </div>
            <span class="course-level">${e(c.level)}</span>
          </article>`).join('')}
        </div>
      </section>`).join('')}
  </div>`;
}

function setupCourses(){
  const buttons=document.querySelectorAll('.course-filters button');
  buttons.forEach(button=>button.onclick=()=>{
    const level=button.dataset.level;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    let count=0;
    document.querySelectorAll('.course-year').forEach(group=>{
      group.querySelectorAll('.course-entry').forEach(row=>{
        row.hidden=level!=='All'&&row.dataset.level!==level;
        if(!row.hidden)count++;
      });
      group.hidden=!group.querySelector('.course-entry:not([hidden])');
    });
    document.querySelector('#course-count').textContent=count+(count===1?' offering':' offerings');
  });
}

function setupSections(id){
  if(id==='courses')setupCourses();
  if(id==='publications')setupArchive();
}
function renderMemories(){
  const years=memories.map(m=>m.date.match(/\d{4}/)?.[0]||'');
  return heading('Memories')+`
    <div class="album-bar">
      <div class="album-years" role="group" aria-label="Filter albums by year">
        ${['All',...new Set(years.filter(Boolean).sort().reverse())].map(y=>`<button data-year="${y}" aria-pressed="${y==='All'}">${y}</button>`).join('')}
      </div>
      <span id="album-count" aria-live="polite">${memories.length} albums</span>
    </div>
    <div class="album-grid">${memories.map((m,i)=>`
      <article class="album-card" data-date="${years[i]}">
        <button class="album-photo" aria-label="Enlarge ${e(m.title)}">
          <img src="${e(m.photos[0])}" alt="${e(m.title)} — photo 1" loading="lazy">
          <span aria-hidden="true">⤢</span>
        </button>
        <div class="album-info">
          <div class="album-meta"><span>${e(m.date)}</span>
            <div class="album-controls">
              <button data-step="-1" aria-label="Previous photo">‹</button>
              <span aria-live="polite"></span>
              <button data-step="1" aria-label="Next photo">›</button>
            </div>
          </div>
          <h2>${e(m.title)}</h2><p>${e(m.description)}</p>
        </div>
      </article>`).join('')}
    </div>
    <dialog class="album-view" aria-labelledby="album-caption">
      <button class="album-close" aria-label="Close">×</button>
      <img alt="">
      <div class="album-meta"><strong id="album-caption"></strong>
        <div class="album-controls"><button data-step="-1" aria-label="Previous photo">‹</button><span aria-live="polite"></span><button data-step="1" aria-label="Next photo">›</button></div>
      </div>
    </dialog></div>`;
}
function setupAlbums(){
  const cards=[...document.querySelectorAll('.album-card')];
  const dialog=document.querySelector('.album-view');
  const indices=cards.map(()=>0);
  let active=0;
  function step(i,delta){
    const m=memories[i],total=m.photos.length;
    const n=indices[i]=(indices[i]+delta+total)%total;
    for(const root of dialog.open?[cards[i],dialog]:[cards[i]]){
      const img=root.querySelector('img');
      img.src=m.photos[n];
      img.alt=m.title+' — photo '+(n+1);
      root.querySelector('.album-controls span').textContent=(n+1)+' / '+total;
    }
  }
  function bind(root,index){
    root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(index(),Number(b.dataset.step)));
    root.onkeydown=ev=>{
      if(['ArrowLeft','ArrowRight'].includes(ev.key)){
        ev.preventDefault();
        step(index(),ev.key==='ArrowRight'?1:-1);
      }
    };
    const img=root.querySelector('img');
    let start;
    img.ontouchstart=ev=>start=ev.touches[0];
    img.ontouchend=ev=>{
      const end=ev.changedTouches[0],dx=end.clientX-start.clientX;
      if(Math.abs(dx)>Math.max(40,Math.abs(end.clientY-start.clientY))){
        if(ev.cancelable)ev.preventDefault();
        step(index(),dx<0?1:-1);
      }
    };
  }
  cards.forEach((card,i)=>{
    bind(card,()=>i);
    step(i,0);
    card.querySelector('.album-photo').onclick=()=>{
      active=i;
      dialog.querySelector('strong').textContent=memories[i].title;
      dialog.showModal();
      step(i,0);
    };
  });
  bind(dialog,()=>active);
  dialog.querySelector('.album-close').onclick=()=>dialog.close();
  dialog.onclick=ev=>{if(ev.target===dialog)dialog.close()};
  const filters=document.querySelectorAll('.album-years button');
  filters.forEach(button=>button.onclick=()=>{
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    const year=button.dataset.year;
    cards.forEach(card=>card.hidden=year!=='All'&&card.dataset.date!==year);
    const count=cards.filter(card=>!card.hidden).length;
    document.querySelector('#album-count').textContent=count+(count===1?' album':' albums');
  });
}

function closeMenus(){document.querySelectorAll('.drop>button').forEach(b=>{b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).hidden=true})}
function route(){
if(location.hash==='#contact')history.replaceState(null,'','#home');
const [id,topic]=(location.hash.slice(1)||'home').split('/');
const selectedTopic=id==='research'?researchTopics.find(t=>t.id===topic):undefined;
document.querySelector('#main').innerHTML=(pages[id]||pages.home)(selectedTopic);
document.title=selectedTopic?`${selectedTopic.title} | Research | UNIST Safe AI Lab`:`${id==='home'?'':(id.charAt(0).toUpperCase()+id.slice(1)+' | ')}UNIST Safe AI Lab`;document.querySelectorAll('nav a').forEach(a=>{a.classList.toggle('active',a.hash===`#${id}` || (['members','alumni'].includes(id) && a.matches('.split-nav > a[href="#professor"]')));if(a.hash===`#${id}`)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});document.querySelectorAll('.drop>button').forEach(b=>b.classList.toggle('active',[...b.nextElementSibling.querySelectorAll('a')].some(a=>a.hash===`#${id}`)));closeMenus();
if(id==='projects'){
  renderProjects();
  document.querySelectorAll('.project-tabs button').forEach(b=>b.onclick=()=>{
    if(b.getAttribute('aria-pressed')==='true')return;
    document.querySelectorAll('.project-card').forEach(card=>reveal.unobserve(card));
    renderProjects(b.dataset.status);
    setupResearchReveal();
  });
}
if(id==='memories')setupAlbums();
reveal.disconnect();
window.scrollTo(0,0);setupSections(id);setupMotion();
if(selectedTopic)document.querySelector('.page-heading').focus({preventScroll:true})}
document.querySelectorAll('.drop>button').forEach(b=>b.onclick=()=>{const was=b.getAttribute('aria-expanded')==='true';closeMenus();b.setAttribute('aria-expanded',String(!was));b.nextElementSibling.hidden=was});document.addEventListener('click',event=>{if(!event.target.closest('.drop') || event.target.closest('.drop a'))closeMenus()});document.addEventListener('keydown',event=>{if(event.key==='Escape'){const open=document.querySelector('.drop>button[aria-expanded="true"]');closeMenus();open?.focus()}});
const siteHeader=document.querySelector('header');
function updateHeader(){siteHeader.classList.toggle('scrolled',scrollY>12)}
window.addEventListener('scroll',updateHeader,{passive:true});
updateHeader();
document.querySelector('#year').textContent=new Date().getFullYear();window.addEventListener('hashchange',route);route();
