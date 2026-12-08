"use strict";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pend=t=>`<p class="pending">${esc(t)}</p>`;
const pages=[];
const folio=(n,label)=>`<div class="folio"><span>${esc(label)}</span><span>${n}</span></div>`;

pages.push({id:"cover",label:"Cover",html:n=>`<article class="page cover">
 <div class="mast"><h1>${esc(MAG.title)}</h1><p>The call to love, lived three ways.</p></div>
 <div class="art" aria-hidden="true">${coverArt()}</div>
 <div class="lines"><div><b>Two lives, one calling</b>A marriage built on prayer</div><div><b>A life given in freedom</b>Single, by choice and by faith</div><div><b>Answering the call to serve</b>A pastor who lives by faith</div></div></article>`});

pages.push({id:"editor",label:"Editor\u2019s Note",html:n=>`<article class="page editor">
 <header class="phead hd-editor">${motif("call")}<div class="kick">Editor\u2019s Note</div><h2>Every life is an answer</h2></header>
 <div class="define"><b>ta\u00b7wag</b><i>noun, Filipino</i><span>A call; the act of calling someone by name.</span></div>
 <p class="lede">“Tawag” is Filipino for a call. This issue listens to three people who heard one and answered it in different ways.</p>
 <div class="cols"><p>We often talk about vocation as if it were only for priests and nuns. Scripture points to something wider: every baptized person is called to love God and neighbor, and that call takes a concrete shape in a state of life. For most it is marriage and family. For some it is a single life given to service. For others it is the priesthood, religious life or pastoral ministry.</p>
 <p>None of these is easy in the 21st century. Families juggle work, money and distance. Single people face the question “when will you settle down?” Those in ministry serve in a world that often shrugs at faith. I asked each of them the same three core questions: how they knew, what blessings and struggles their life brings today, and why faith in God holds it together.</p>
</div>
 <div class="verse">“Each of you should use whatever gift you have received to serve others.”<small>1 Peter 4:10</small></div>
 <p class="sign">${esc(MAG.editor)}<small>Editor</small></p>${folio(n,"Editor\u2019s Note")}</article>`});

pages.push({id:"contents",label:"Contents",html:n=>`<article class="page"><header class="phead hd-contents">${motif("grid")}<h2>Contents</h2><p>Three ways of God’s calling</p></header>
 <div class="tiles">${FEATURES.map(f=>`<a class="tile ${f.cls||"mar"}" href="#${f.id}"><div class="ti" aria-hidden="true">${PHOTOS[f.id]?`<img src="${PHOTOS[f.id].src}" alt="">`:icon(f.id)}</div><span class="n">${String(idx(f.id)).padStart(2,"0")}</span><h3>${esc(f.title)}</h3><span>${esc(f.kick.split(" · ")[1])}</span></a>`).join("")}</div>
 <div class="contents">${[["editor","Editor\u2019s Note","Why this issue"],["reflection","Reflection","See, judge, act"],["conclusion","Conclusion","One call, many answers"]].map(([id,t,sub])=>`<a href="#${id}"><span class="n">${String(idx(id)).padStart(2,"0")}</span><div><h3>${esc(t)}</h3><span>${esc(sub)}</span></div></a>`).join("")}</div>
 <div class="issue-strip"><span class="hint"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5a2 2 0 0 1 4 0v5"/><path d="M13 10a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v4a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.9-2.6L5.3 14a1.8 1.8 0 0 1 2.9-2.1L9 13"/></svg>Tap any entry to jump to it</span></div>
 ${folio(n,"Contents")}</article>`});

FEATURES.forEach(f=>pages.push({id:f.id,label:f.title,html:n=>`<article class="page feat ${f.cls}">
 <header class="hero"><div class="scene" aria-hidden="true">${scene(f.id)}</div><div class="htxt"><div class="kick">${esc(f.kick.split(" \u00b7 ")[1])}</div><h2>${esc(f.title)}</h2><p>${esc(f.intro)}</p></div></header>
 <div class="fbody">${PHOTOS[f.id]?`<figure class="ph ${PHOTOS[f.id].style}"><img src="${PHOTOS[f.id].src}" alt="${esc(PHOTOS[f.id].cap)}"><figcaption>${esc(PHOTOS[f.id].cap)}</figcaption></figure>`:""}
 <p class="who">${esc(f.who)}</p>
 <div class="qa">${f.q.map((x,i)=>`<section class="blk"><h3><span class="core">Question ${i+1} of 3</span>${esc(x.q)}</h3>${x.a?`<p class="ans lead${i===0?" first":""}">${esc(x.a)}</p>${x.sub.map(y=>Array.isArray(y)?`<h4>${esc(y[0])}</h4><p class="ans">${esc(y[1])}</p>`:"").join("")}`:`<ul>${x.sub.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>${pend("Answer pending.")}`}</section>${i===0&&f.pull?`<blockquote class="pull"><span aria-hidden="true">“</span>${esc(f.pull)}</blockquote>`:""}`).join("")}</div>
 <p class="note">${esc(f.fmt||"Answers edited for length.")}</p></div><div class="folio"><span>${esc(f.kick.split(" \u00b7 ")[1])}</span><span>${n}</span></div></article>`}));

pages.push({id:"reflection",label:"Reflection",html:n=>`<article class="page"><header class="phead hd-reflect">${motif("sja")}<div class="kick">Reflection Corner</div><h2>See, judge, act</h2></header>
 <div class="sja">${[["See","--green","see","What I saw and heard in the three interviews"],["Judge","--gold","judge","What it means in the light of faith and of my own life"],["Act","--rose","act","What I will do about it now"]].map(([h,c,k,hint])=>`<div style="--c:var(${c})"><div class="sh"><span class="ic" aria-hidden="true">${sjaIcon[k]}</span><div><h3>${h}</h3><small>${esc(hint)}</small></div></div>${REFLECT[k]?`<p class="ans">${esc(REFLECT[k])}</p>`:pend(hint+": to be written by "+MAG.editor+".")}</div>`).join("")}</div>
 ${folio(n,"Reflection")}</article>`});

pages.push({id:"conclusion",label:"Conclusion",html:n=>`<article class="page"><header class="phead hd-concl">${motif("roads")}<div class="kick">Conclusion</div><h2>One call, many answers</h2></header>
 <div class="cols"><p>A mother raising her children from overseas, a student at peace with being single, and a pastor who lives by faith spend their days very differently. Yet their stories meet at the same point: a vocation is less a plan we draw up than a response to love. The wife waited on a novena. The pastor tested his calling against Scripture. My friend stopped measuring himself against other people’s timelines.</p>
 <p>The 21st century makes that yes harder to hear. There is more noise, more choice and less silence. But the people in these pages show that a calling still comes, often quietly, through family, community and prayer, and that faith is what keeps it alive when the feeling fades.</p>
 <p>A calling is also not limited to these three states of life. Any work, an IT career included, becomes a vocation when it is done in service of others. Whatever shape your life takes, the invitation is the same: listen, discern, and answer with your whole heart.</p></div>
 <p class="closer">Listen. Discern. Answer with your whole heart.</p>
 <div class="credit"><div><b>Editor, Writer, Interviewer, Layout</b>${esc(MAG.editor)}</div><div><b>Interviewees</b>Milagros &amp; Jonathan Dioscoro<br>Marcus Macaranas<br>Ricky Garcia</div></div>
 ${folio(n,"Conclusion")}</article>`});
