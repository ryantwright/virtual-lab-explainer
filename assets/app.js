/* The Virtual Lab explainer — behavior.
   Content and data are in data.js, loaded before this file.
   Four independent modules: hero plate, meeting simulator, design loop, builder. */

/* ============ hero plate ============ */
(function(){
  var g=document.getElementById('plate'); if(!g) return;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var order=[];
  for(var i=0;i<96;i++){
    var d=document.createElement('div');
    d.className='well '+(CTRL.indexOf(i)>-1?'ctrl':HIT.indexOf(i)>-1?'design':'design');
    g.appendChild(d); order.push(d);
  }
  function fill(){
    order.forEach(function(d,i){
      setTimeout(function(){
        d.classList.add('in');
        if(HIT.indexOf(i)>-1) setTimeout(function(){d.classList.remove('design');d.classList.add('hit')},700);
      }, reduce?0:i*11);
    });
  }
  if(reduce){order.forEach(function(d,i){d.classList.add('in');if(HIT.indexOf(i)>-1){d.classList.remove('design');d.classList.add('hit')}});}
  else if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){fill();io.disconnect()}},{threshold:.2});
    io.observe(g);
  } else fill();
})();

/* ============ meeting simulator ============ */
(function(){
var root=document.getElementById('simRoot'); if(!root) return;


root.innerHTML=
'<div class="ctrlbar">'+
'<div><label class="f" for="sPreset">Meeting</label><select id="sPreset"><option value="0">Team selection</option><option value="1" selected>Project specification</option><option value="2">ESM implementation</option></select></div>'+
'<div><label class="f" for="sRounds">Rounds (N) <span id="sRv">3</span></label><input type="range" id="sRounds" min="0" max="3" step="1" value="3"></div>'+
'<div><label class="f" for="sCritic">Scientific Critic</label><select id="sCritic"><option value="1" selected>In the meeting</option><option value="0">Absent</option></select></div>'+
'<div><label class="f" for="sHil">Decision points</label><select id="sHil"><option value="1" selected>Ask me</option><option value="0">Auto-advance</option></select></div>'+
'<div><label class="f" for="sPar">Parallel runs</label><select id="sPar"><option value="5" selected>5, then merge</option><option value="1">1</option></select></div>'+
'</div>'+
'<div class="card" style="margin-bottom:18px;background:var(--paper-2);border-color:var(--rule)"><div class="eyebrow" style="margin-bottom:6px">Agenda from the human researcher</div><div class="small" id="sAgenda" style="color:var(--ink)"></div></div>'+
'<div class="chips" id="sRoster"></div>'+
'<div style="display:flex;gap:9px;align-items:center;flex-wrap:wrap;margin-bottom:4px"><button id="sRun">Run meeting</button><button id="sReset" class="ghost">Reset</button><span class="eyebrow" id="sPhase"></span></div>'+
'<div id="sTx" style="margin-bottom:18px"></div>'+
'<div class="stats" id="sStats"></div>';

var q=function(i){return document.getElementById(i)};
var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')};
var timers=[],cur=null;

function build(){
  var p=P[+q('sPreset').value],cr=q('sCritic').value==='1',N=+q('sRounds').value;
  var s=[],team=p.team.slice();
  if(cr)team.push(SC);
  s.push(p.open);
  for(var r=0;r<N&&r<p.rounds.length;r++){
    p.rounds[r].forEach(function(t){ if(t.a===SC&&!cr)return; var o={};for(var k in t)o[k]=t[k];o.r=r+1;s.push(o); });
  }
  s.push(p.close);
  return {p:p,seq:s,team:team,N:N};
}
function roster(st){
  q('sRoster').innerHTML=st.team.map(function(a){
    return '<span class="chip '+a.k+'" data-a="'+esc(a.n)+'" style="--c:var(--'+a.k+');--cbg:var(--'+a.k+'-bg)"><i class="dot" style="background:currentColor"></i>'+esc(a.n)+'</span>';
  }).join('');
}
function stats(st){
  var par=+q('sPar').value,turns=st.seq.length,merge=par>1?3:0;
  var words=0; st.seq.forEach(function(t){words+=t.w}); words=words*par+(par>1?1800:0);
  q('sStats').innerHTML=[
    ['Turns per run',turns],['Model calls',(turns*par+merge).toLocaleString()],
    ['Agent words',(words/1000).toFixed(1)+'k'],['Human words','~'+(st.p.agenda.split(/\s+/).length+15)],
    ['Wall clock','5\u201310 min']
  ].map(function(x){return '<div><b>'+x[1]+'</b><span>'+x[0]+'</span></div>'}).join('');
}
function render(){
  timers.forEach(clearTimeout);timers=[];clearTimeout(timer);
  q('sRun').textContent='Run meeting';q('sRun').disabled=false;
  var st=build();cur=st;
  q('sRv').textContent=st.N;
  q('sAgenda').textContent=st.p.agenda;
  q('sPhase').textContent=st.p.type+(+q('sPar').value>1?' \u00b7 5 parallel + merge':'');
  roster(st);stats(st);
  q('sTx').innerHTML='<div class="small" style="padding:16px 0;border-top:1px solid var(--rule)">'+st.seq.length+' turns queued. Press run to play the meeting.</div>';
}
function turnHTML(t,st){
  return '<div class="turn"><div><div class="who" style="color:var(--'+t.a.k+')">'+esc(t.a.n)+'</div><div class="meta">'+(t.r?'round '+t.r:(t===st.p.open?'opening':'final answer'))+'</div></div><div class="say">'+esc(t.t)+'</div></div>';
}
function mergeHTML(p){
  return '<div class="merge"><div class="eyebrow" style="margin-bottom:12px">The same meeting, run five times</div>'+
  p.variants.map(function(v,i){return '<div class="mrun"><span>run '+(i+1)+'</span><div>'+esc(v)+'</div></div>'}).join('')+
  '<div class="mout"><div class="eyebrow" style="color:inherit;opacity:.75;margin-bottom:5px">Merge meeting, temperature 0.2</div>'+esc(p.merged)+'</div></div>';
}
/* ---- decision gates: where a human researcher actually has a lever ---- */

function resolve(st,gi,g){
  if(g.at==='open')return 0;
  if(g.at==='close')return st.seq.length-1;
  if(g.at==='critic'){
    for(var i=0;i<st.seq.length;i++){ if(st.seq[i].a===SC&&st.seq[i].r===g.r)return i; }
  }
  return -1;
}
function gateMap(st){
  var m={},gs=GATES[+q('sPreset').value]||[];
  gs.forEach(function(g){ var i=resolve(st,0,g); if(i>-1)m[i]=g; });
  return m;
}

function humanHTML(choice){
  return '<div class="turn human"><div><div class="who" style="color:var(--hum)">You</div><div class="meta">human researcher</div></div><div><div class="say" style="font-weight:600">'+esc(choice.l)+'</div><div class="say" style="color:var(--ink-soft);margin-top:5px;font-size:.96rem">'+esc(choice.c)+'</div></div></div>';
}
function gateHTML(g){
  return '<div class="gate"><div class="eyebrow" style="margin-bottom:7px">Your call</div><div class="gq">'+esc(g.q)+'</div>'+
  g.o.map(function(o,i){return '<button class="opt gopt" data-i="'+i+'">'+esc(o.l)+'</button>'}).join('')+'</div>';
}
function outcomeHTML(flags,cr){
  var bad=flags.indexOf('missed')>-1&&!cr;
  var hedged=flags.indexOf('hedge')>-1;
  if(bad)return '<div class="outcome bad"><div class="eyebrow" style="margin-bottom:6px;color:var(--crit)">How this ends</div><p style="margin:0">You shipped a scoring function that returns random numbers, and there was no critic in the room to catch it. Four rounds of folding later, every ranking the pipeline produced was noise. You find out at the bench, about eight weeks from now.</p></div>';
  if(hedged)return '<div class="outcome bad"><div class="eyebrow" style="margin-bottom:6px;color:var(--crit)">How this ends</div><p style="margin:0">The team recommended pursuing both approaches. A hedge cannot be executed, so you write the rule you should have written at the start and pay for the meeting a second time.</p></div>';
  if(flags.indexOf('caught')>-1)return '<div class="outcome good"><div class="eyebrow" style="margin-bottom:6px;color:var(--sci)">How this ends</div><p style="margin:0">You read the code and found the placeholder. That single act of reading is what separates this framework from an expensive way to generate plausible-looking Python.</p></div>';
  return '<div class="outcome good"><div class="eyebrow" style="margin-bottom:6px;color:var(--sci)">How this ends</div><p style="margin:0">Meeting closed with a decision you can act on. In the published project this phase took one set of parallel meetings and about ten minutes.</p></div>';
}

var step=0,flags=[],timer=null,showMerge=false;

function play(){
  clearTimeout(timer);
  var st=cur,gm=st.gm,par=+q('sPar').value;
  if(step>=st.seq.length){
    q('sPhase').textContent='meeting closed';
    Array.prototype.forEach.call(q('sRoster').children,function(c){c.classList.add('on')});
    if(showMerge||par>1){var m=document.createElement('div');m.innerHTML=mergeHTML(st.p);q('sTx').appendChild(m.firstChild)}
    var o=document.createElement('div');o.innerHTML=outcomeHTML(flags,q('sCritic').value==='1');q('sTx').appendChild(o.firstChild);
    q('sRun').textContent='Run meeting';q('sRun').disabled=false;
    return;
  }
  var t=st.seq[step],i=step;
  var d=document.createElement('div');d.innerHTML=turnHTML(t,st);q('sTx').appendChild(d.firstChild);
  Array.prototype.forEach.call(q('sRoster').children,function(c){c.classList.toggle('on',c.dataset.a===t.a.n)});
  q('sPhase').textContent=t.r?'round '+t.r+' of '+st.N:(i===0?'opening':'summary and recommendation');
  step++;
  var g=(q('sHil').value==='1')?gm[i]:null;
  if(g){
    q('sPhase').textContent='waiting on you';
    var gd=document.createElement('div');gd.innerHTML=gateHTML(g);q('sTx').appendChild(gd.firstChild);
    var node=q('sTx').lastChild;
    Array.prototype.forEach.call(node.querySelectorAll('.gopt'),function(b){
      b.onclick=function(){
        var c=g.o[+b.dataset.i];
        if(c.f)flags.push(c.f); if(c.m)showMerge=true;
        var h=document.createElement('div');h.innerHTML=humanHTML(c);
        node.parentNode.replaceChild(h.firstChild,node);
        play();
      };
    });
    return;
  }
  timer=setTimeout(play,620);
}
function run(){
  clearTimeout(timer);
  step=0;flags=[];showMerge=false;
  cur.gm=gateMap(cur);
  q('sTx').innerHTML='';
  q('sRun').textContent='Running';q('sRun').disabled=true;
  play();
}

q('sPreset').onchange=function(){
  var p=P[+this.value]; q('sRounds').max=p.rounds.length;
  if(+q('sRounds').value>p.rounds.length)q('sRounds').value=p.rounds.length;
  render();
};
['sRounds','sCritic','sPar','sHil'].forEach(function(i){q(i).oninput=render;q(i).onchange=render});
q('sRun').onclick=run; q('sReset').onclick=render;
render();
})();

/* ============ design loop funnel ============ */
(function(){
var root=document.getElementById('loopRoot'); if(!root) return;

root.innerHTML=
'<div style="display:flex;align-items:center;gap:14px;margin-bottom:16px"><span class="eyebrow" style="white-space:nowrap">Round</span><input type="range" id="lRd" min="0" max="4" step="1" value="1" style="flex:1" aria-label="Round"><b id="lRl" style="font-family:var(--sans);font-weight:800;font-size:1.1rem;min-width:14px;text-align:right">1</b></div>'+
'<p class="small" id="lCtx" style="min-height:3.2em"></p>'+
'<div class="funnel">'+NAMES.map(function(n,i){
  return '<div class="fstage" style="background:var('+BGS[i]+');color:var('+n[1]+')"><div class="fl">'+n[0]+'</div><div class="fv" id="lV'+i+'">\u2014</div><div class="fc" id="lC'+i+'"></div></div>';
}).join('')+'</div>'+
'<div class="card" style="background:var(--paper-2);border-color:var(--rule)"><div class="eyebrow" style="margin-bottom:6px">The selection rule the PI agent wrote</div><p class="small" style="margin:0;color:var(--ink)">Score every candidate on all three tools and combine them into one weighted score. The Rosetta term carries a negative weight, because a more negative interface energy is a better one. Getting that sign backwards would have inverted the entire ranking.</p></div>'+
'<div class="eyebrow" style="margin:26px 0 12px">Across four rounds and four scaffolds</div>'+
'<div class="stats"><div><b>1,284</b><span>structures folded</span></div><div><b>92</b><span>sent to the bench</span></div><div><b>&gt;90%</b><span>expressed, soluble</span></div><div><b>2</b><span>gained variant binding</span></div></div>'+
'<div style="margin-top:20px">'+
'<div class="turn" style="border-top:1px solid var(--rule)"><div><div class="who mono" style="font-family:var(--mono);font-size:.82rem;font-weight:500">Nb21</div><div class="meta">I77V L59E Q87A R37Q</div></div><div class="say small" style="color:var(--ink)">Gained binding to JN.1 and KP.3 while keeping its ancestral binding. The parent nanobody barely touches JN.1.</div></div>'+
'<div class="turn"><div><div class="who mono" style="font-family:var(--mono);font-size:.82rem;font-weight:500">Ty1</div><div class="meta">V32F G59D N54S F32S</div></div><div class="say small" style="color:var(--ink)">Newly acquired JN.1 binding. All four mutations sit in the CDR loops, and position 32 was mutated twice across rounds, the second time reversing the first.</div></div>'+
'</div>';

var r=document.getElementById('lRd');
function up(){
  var d=D[+r.value];
  document.getElementById('lRl').textContent=r.value;
  document.getElementById('lCtx').textContent=d.c;
  d.s.forEach(function(x,i){
    document.getElementById('lV'+i).textContent=x[0];
    document.getElementById('lC'+i).textContent=x[1];
  });
}
r.oninput=up; up();
})();

/* ============ human-in-the-loop builder ============ */
(function(){
var root=document.getElementById('buildRoot'); if(!root) return;
var S={q:"",dom:DEF,team:[],rule:"",tool:"",n:96,nlabel:"",step:0};
var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
var q=function(i){return document.getElementById(i)};

function tags(list){
  var h='<span class="tag pi">PI agent</span>';
  h+=list.map(function(a){return '<span class="tag sci">'+esc(a)+'</span>'}).join('');
  return h+'<span class="tag crit">Scientific Critic</span>';
}
function opts(list,ph){
  return '<div>'+list.map(function(o){return '<button class="opt" data-v="'+esc(o)+'">'+esc(o)+'</button>'}).join('')+'</div>'+
  '<input type="text" id="bWi" placeholder="'+esc(ph)+'" aria-label="'+esc(ph)+'" style="margin-top:4px">';
}
function foot(label){
  return '<div style="display:flex;gap:12px;align-items:center;margin-top:14px;flex-wrap:wrap"><button id="bGo">'+label+'</button><span class="warn" id="bWarn"></span></div>';
}
function wire(next){
  var sel=null;
  Array.prototype.forEach.call(root.querySelectorAll('.opt'),function(b){
    b.onclick=function(){
      Array.prototype.forEach.call(root.querySelectorAll('.opt'),function(x){x.classList.remove('sel')});
      b.classList.add('sel'); sel=b.dataset.v; q('bWi').value='';
    };
  });
  q('bWi').oninput=function(){ if(this.value.trim()){Array.prototype.forEach.call(root.querySelectorAll('.opt'),function(x){x.classList.remove('sel')});sel=null} };
  q('bGo').onclick=function(){
    var w=q('bWi').value.trim(), v=w||sel;
    if(!v){q('bWarn').textContent='Pick one or write your own.';return}
    next(v,!!w);
  };
}
function rail(){
  return '<div class="rail">'+STEPS.map(function(s,i){return '<span class="pip '+(i===S.step?'on':i<S.step?'done':'')+'">'+s+'</span>'}).join('')+'</div>';
}

/* ---- generate a runnable virtual_lab Python file from the builder state ---- */
function pyStr(s){return '"'+String(s==null?'':s).replace(/\\/g,'\\\\').replace(/"/g,'\\"').replace(/\r/g,'').replace(/\n/g,'\\n')+'"';}
function pyId(s){var id=String(s).toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'');if(!id)id='agent';if(!/^[a-z_]/.test(id))id='a_'+id;return id;}
function agentBlock(v,title,expertise,goal,role){
  return v+' = Agent(\n'+
  '    title='+pyStr(title)+',\n'+
  '    expertise='+pyStr(expertise)+',\n'+
  '    goal='+pyStr(goal)+',\n'+
  '    role='+pyStr(role)+',\n'+
  '    model=MODEL,\n)\n';
}
function genPython(S){
  var domain=S.dom.d, question=S.q, rule=S.rule||'(no agenda rule set)', tool=S.tool||'(no tool constraint set)', budget=S.nlabel||String(S.n);
  var used={}, sci=S.team.map(function(t){var id=pyId(t);while(used[id])id=id+'_x';used[id]=1;return {id:id,title:t};});
  var firstSci=sci.length?sci[0].id:'principal_investigator';
  var o='';
  o+='"""\n';
  o+='Virtual Lab project, generated by the Virtual Lab explainer.\n';
  o+='https://ryantwright.github.io/virtual-lab-explainer/\n\n';
  o+='Framework: Swanson, K., Wu, W., Bulaong, N.L., Pak, J.E. and Zou, J.\n';
  o+='The Virtual Lab of AI agents designs new SARS-CoV-2 nanobodies.\n';
  o+='Nature 646 (2025). https://doi.org/10.1038/s41586-025-09442-9\n';
  o+='Code: https://github.com/zou-group/virtual-lab  (pip install virtual-lab)\n\n';
  o+='Constructing the agents runs on import. The five meetings run only when you\n';
  o+='execute this file directly, because they call the OpenAI API. The OpenAI client\n';
  o+='reads your key from the OPENAI_API_KEY environment variable.\n';
  o+='"""\n\n';
  o+='from pathlib import Path\n\n';
  o+='from virtual_lab import Agent, run_meeting\n\n';
  o+='MODEL = "gpt-5.2"  # any OpenAI model id the virtual_lab package supports\n\n';
  o+='# Your inputs, from the builder.\n';
  o+='RESEARCH_QUESTION = '+pyStr(question)+'\n';
  o+='DOMAIN = '+pyStr(domain)+'\n';
  o+='AGENDA_RULE = '+pyStr(rule)+'\n';
  o+='TOOL_CONSTRAINT = '+pyStr(tool)+'\n';
  o+='VALIDATION_BUDGET = '+pyStr(budget)+'\n\n';
  o+='# --- Agents: four fields each (title, expertise, goal, role) ---\n';
  o+='# In the real workflow the human writes the PI and Critic and the PI writes the\n';
  o+='# scientists. These are starting definitions from your builder inputs. Refine\n';
  o+='# expertise, goal, and role before running: vague expertise produces vague advice.\n\n';
  o+=agentBlock('principal_investigator','Principal Investigator',
    'leading an interdisciplinary team that applies computation and machine learning to '+domain,
    'produce a rigorous, executable plan that answers the research question',
    'lead the team, synthesize each meeting into decisions, and own the agenda')+'\n';
  o+=agentBlock('scientific_critic','Scientific Critic',
    'providing critical feedback for scientific research',
    'ensure that proposed research projects and implementations are rigorous, detailed, feasible, and scientifically sound',
    'provide critical feedback to identify and correct all errors and demand that scientific answers that are maximally complete and detailed but simple and not overly complex')+'\n';
  sci.forEach(function(a){
    o+=agentBlock(a.id,a.title,
      'the methods, tools, and literature a '+a.title+' brings to '+domain,
      'contribute '+a.title+' expertise so the design is sound in your area',
      'analyze the agenda as a '+a.title+', propose concrete choices, and flag problems others would miss')+'\n';
  });
  o+='# Team meetings use the PI as team lead, and the scientists plus the critic as members.\n';
  o+='team_members = ('+sci.map(function(a){return a.id;}).concat('scientific_critic').join(', ')+')\n\n';
  o+='if __name__ == "__main__":\n';
  o+='    save_dir = Path("discussions")\n';
  o+='    save_dir.mkdir(exist_ok=True)\n\n';
  o+='    # Phase 1: Team selection (individual meeting with the PI).\n';
  o+='    # The published project ran this five times in parallel, then merged the runs.\n';
  o+='    run_meeting(\n';
  o+='        meeting_type="individual",\n';
  o+='        team_member=principal_investigator,\n';
  o+='        agenda=f"Assemble a team to answer this research question: {RESEARCH_QUESTION}. "\n';
  o+='               f"Propose the scientist agents needed, each with a title, expertise, goal, and role.",\n';
  o+='        agenda_questions=(\n';
  o+='            "Which scientific disciplines does this question require?",\n';
  o+='            "What is the title, expertise, goal, and role of each agent?",\n';
  o+='        ),\n';
  o+='        save_dir=save_dir,\n';
  o+='        save_name="team_selection",\n';
  o+='        num_rounds=0,\n';
  o+='    )\n\n';
  o+='    # Phase 2: Project specification (team meeting). Your agenda rule is attached.\n';
  o+='    run_meeting(\n';
  o+='        meeting_type="team",\n';
  o+='        team_lead=principal_investigator,\n';
  o+='        team_members=team_members,\n';
  o+='        agenda=f"Design an approach to answer the research question: {RESEARCH_QUESTION}. "\n';
  o+='               f"Decide the modality and the strategy and justify each choice for a {DOMAIN} problem.",\n';
  o+='        agenda_questions=(\n';
  o+='            "What overall approach will you take, and why?",\n';
  o+='            "What are the main design decisions, and what did you choose for each?",\n';
  o+='            "What are the biggest risks, and how will you handle them?",\n';
  o+='        ),\n';
  o+='        agenda_rules=(AGENDA_RULE,),\n';
  o+='        save_dir=save_dir,\n';
  o+='        save_name="project_specification",\n';
  o+='        num_rounds=3,\n';
  o+='    )\n\n';
  o+='    # Phase 3: Tools selection (team meeting). Your tool constraint is attached as a rule.\n';
  o+='    run_meeting(\n';
  o+='        meeting_type="team",\n';
  o+='        team_lead=principal_investigator,\n';
  o+='        team_members=team_members,\n';
  o+='        agenda=f"Choose the computational tools and datasets for this {DOMAIN} project. "\n';
  o+='               f"Research question: {RESEARCH_QUESTION}.",\n';
  o+='        agenda_questions=(\n';
  o+='            "Which tools and datasets will you use for each step of the pipeline?",\n';
  o+='            "Why is each choice appropriate, and what are its limits?",\n';
  o+='        ),\n';
  o+='        agenda_rules=(AGENDA_RULE, f"Tool constraint from the researcher: {TOOL_CONSTRAINT}."),\n';
  o+='        save_dir=save_dir,\n';
  o+='        save_name="tools_selection",\n';
  o+='        num_rounds=3,\n';
  o+='    )\n\n';
  o+='    # Phase 4: Tools implementation (one individual meeting per tool with the relevant\n';
  o+='    # scientist). Example with the first scientist; repeat for each tool you selected.\n';
  o+='    run_meeting(\n';
  o+='        meeting_type="individual",\n';
  o+='        team_member='+firstSci+',\n';
  o+='        agenda="Write the code for one selected tool. Document every function, define "\n';
  o+='               "everything you use, and leave no placeholders.",\n';
  o+='        agenda_questions=(\n';
  o+='            "What does the script take as input and produce as output?",\n';
  o+='            "How is each function implemented, with no placeholders?",\n';
  o+='        ),\n';
  o+='        agenda_rules=("Leave no placeholders. Define every function and value you use.",),\n';
  o+='        save_dir=save_dir,\n';
  o+='        save_name="tools_implementation",\n';
  o+='        num_rounds=2,\n';
  o+='    )\n\n';
  o+='    # Phase 5: Workflow design (individual meeting with the PI). Validation budget attached.\n';
  o+='    run_meeting(\n';
  o+='        meeting_type="individual",\n';
  o+='        team_member=principal_investigator,\n';
  o+='        agenda=f"Write the selection rule that combines the tool outputs into one score "\n';
  o+='               f"and selects candidates for validation. Research question: {RESEARCH_QUESTION}.",\n';
  o+='        agenda_questions=(\n';
  o+='            "How are the tool outputs combined into a single score?",\n';
  o+='            "How many candidates advance at each step, given the validation budget?",\n';
  o+='        ),\n';
  o+='        agenda_rules=(f"Validation budget from the researcher: {VALIDATION_BUDGET}.",),\n';
  o+='        save_dir=save_dir,\n';
  o+='        save_name="workflow_design",\n';
  o+='        num_rounds=1,\n';
  o+='    )\n';
  return o;
}

function render(){
  if(S.step===0){
    root.innerHTML=rail()+'<div class="card"><p class="ask">What are you trying to find out?</p>'+
    '<p class="small" style="margin-bottom:12px">This is the only thing the framework needs to start. The PI agent reads it and recruits a team from it.</p>'+
    '<textarea id="bQ" rows="3" aria-label="Research question" placeholder="Design a molecule, model a system, test a mechanism\u2026"></textarea>'+
    '<div class="eyebrow" style="margin:16px 0 8px">Or start from one of these</div>'+
    PRE.map(function(p){return '<button class="opt" data-v="'+esc(p)+'">'+esc(p)+'</button>'}).join('')+
    foot('Recruit the team')+'</div>';
    Array.prototype.forEach.call(root.querySelectorAll('.opt'),function(b){
      b.onclick=function(){Array.prototype.forEach.call(root.querySelectorAll('.opt'),function(x){x.classList.remove('sel')});b.classList.add('sel');q('bQ').value=b.dataset.v};
    });
    q('bGo').onclick=function(){
      var v=q('bQ').value.trim();
      if(!v){q('bWarn').textContent='Write a question or pick one.';return}
      S.q=v; S.dom=DEF;
      for(var i=0;i<DOM.length;i++){if(DOM[i].k.test(v)){S.dom=DOM[i];break}}
      S.team=S.dom.t.slice(); S.step=1; render();
    };
    return;
  }
  if(S.step===1){
    root.innerHTML=rail()+'<div class="card"><div class="eyebrow" style="margin-bottom:6px">Your question</div><p style="margin-bottom:16px">'+esc(S.q)+'</p>'+
    '<p class="small" style="margin-bottom:12px">The PI agent ran team selection five times in parallel, merged the results, and reads this as a '+esc(S.dom.d)+' problem. Proposed team:</p>'+tags(S.team)+'</div>'+
    '<div class="card" style="margin-top:14px"><p class="ask">Is that the right room?</p>'+
    '<p class="small" style="margin-bottom:12px">The agents will not notice a missing discipline. They only know what you told them.</p>'+
    opts(["Approve the team as proposed","Add an experimentalist who owns the validation step","Add a domain skeptic with no stake in the method","Swap the ML seat for a statistician"],"Or name a discipline to add")+
    foot('Set the agenda rule')+'</div>';
    wire(function(v,custom){
      if(custom)S.team.push(v);
      else if(/experimentalist/.test(v))S.team.push('Experimental Lead');
      else if(/skeptic/.test(v))S.team.push('Independent Domain Skeptic');
      else if(/statistician/.test(v))S.team=S.team.map(function(a){return /Machine Learning/.test(a)?'Applied Statistician':a});
      S.step=2;render();
    });
    return;
  }
  if(S.step===2){
    root.innerHTML=rail()+'<div class="card"><div class="eyebrow" style="margin-bottom:8px">First team meeting, no agenda rules attached</div>'+
    '<p style="margin:0;font-style:italic">\u201cBoth approaches have merit. We recommend pursuing them in parallel and rebalancing as evidence accumulates.\u201d</p></div>'+
    '<div class="card" style="margin-top:14px"><p class="ask">What rule forces a decision?</p>'+
    '<p class="small" style="margin-bottom:12px">Left alone the agents hedge, and a hedge cannot be executed. This is the highest-leverage sentence you will write.</p>'+
    opts(["Choose only one option per question","Justify every choice with a specific citation","Name the single assumption that would sink this if wrong","Reject any answer that cannot be run this month"],"Or write your own rule")+
    foot('Pick the tools')+'</div>';
    wire(function(v){S.rule=v;S.step=3;render()});
    return;
  }
  if(S.step===3){
    root.innerHTML=rail()+'<div class="card"><div class="eyebrow" style="margin-bottom:8px">Second team meeting, your rule attached</div>'+
    '<p class="small" style="margin-bottom:10px">The team committed to one approach and proposed a tool set for '+esc(S.dom.d)+'.</p>'+
    S.dom.o.map(function(o){return '<div style="font-size:.98rem;padding:3px 0">\u00b7 '+esc(o)+'</div>'}).join('')+
    '<p class="small" style="margin:14px 0 0;color:var(--crit)">The agents do not know what you can actually run. '+esc(S.dom.h)+'.</p></div>'+
    '<div class="card" style="margin-top:14px"><p class="ask">What constrains the tool set?</p>'+
    '<p class="small" style="margin-bottom:12px">The training cutoff bites here too. Left alone the agents reach for whatever was current when they were trained.</p>'+
    opts(["Only what runs on hardware we already have","Only tools with published benchmarks in this field","Only open source, no license spend","Only what a first-year student could rerun"],"Or write your own constraint")+
    foot('Set the budget')+'</div>';
    wire(function(v){S.tool=v;S.step=4;render()});
    return;
  }
  if(S.step===4){
    root.innerHTML=rail()+'<div class="card"><div class="eyebrow" style="margin-bottom:8px">The PI wrote the selection rule</div>'+
    '<p class="small" style="margin:0">Score every candidate on each tool, combine into a weighted score, carry the top few into the next round, repeat. It has no idea how many candidates you can put through '+esc(S.dom.v)+', and that number decides how aggressively the loop has to filter.</p></div>'+
    '<div class="card" style="margin-top:14px"><p class="ask">How many candidates reach validation?</p>'+
    opts(["12, one exploratory batch","96, one plate or one run","384, four plates","Whatever survives, no fixed cap"],"Or write a number")+
    foot('Configure the run')+'</div>';
    wire(function(v){var m=v.match(/\d+/);S.n=m?parseInt(m[0],10):0;S.nlabel=v;S.step=5;render()});
    return;
  }

  root.innerHTML=rail()+
  '<div class="card"><div class="eyebrow" style="margin-bottom:6px">Your lab, configured</div>'+
  '<p style="font-size:1.1rem;margin-bottom:16px">'+esc(S.q)+'</p>'+tags(S.team)+
  '<div style="margin-top:14px;border-top:1px solid var(--rule);padding-top:12px">'+
  [['Agenda rule',S.rule],['Tool constraint',S.tool],['Validation budget',S.nlabel||String(S.n)]].map(function(x){
    return '<div class="mrun" style="grid-template-columns:132px minmax(0,1fr)"><span>'+x[0]+'</span><div>'+esc(x[1])+'</div></div>';
  }).join('')+'</div></div>'+

  '<div class="card" style="margin-top:14px"><h3>What runs without you</h3>'+
  '<p class="small" style="margin-bottom:14px">Team selection, project specification, tool selection, writing and debugging every script, and designing the scoring rule.</p>'+
  '<h3>What stays yours</h3>'+
  '<p class="small" style="margin:0">The question. The rule that forces a decision. The knowledge of what you can actually run. The number of things you can test. And catching the code that looks right and is not.</p></div>'+

  '<div class="card" style="margin-top:14px"><h3 style="margin-bottom:10px">Next steps</h3><ol class="steps">'+
  ['<code>pip install virtual-lab</code>, then set your model API key as an environment variable.',
   'Open the nanobody notebook in the repo and use it as the template. It maps one to one onto the five phases.',
   'Write your PI and Critic prompts. Four fields each: title, expertise, goal, role. Everything downstream inherits from these.',
   'Run team selection as an individual meeting with the PI, five in parallel, then one merge.',
   'Run project specification as a team meeting, three rounds, Critic in, with your rule attached as an agenda rule.',
   'Run one individual meeting per tool with the relevant scientist and the Critic. Expect the first draft to contain a placeholder that looks like real code.',
   'Read only the PI summaries. That is the point of the architecture.',
   'Execute, then hand '+(S.n?S.n:'the survivors')+' candidates to '+esc(S.dom.v)+'.'].map(function(t){return '<li><div>'+t+'</div></li>'}).join('')+
  '</ol><p class="small" style="margin-top:14px">Budget roughly 300 model calls for the design phase. Wall clock is about 5 to 10 minutes per meeting, whether you run one or five in parallel.</p></div>'+

  '<div class="card" style="margin-top:14px"><h3 style="margin-bottom:8px">Runnable Python</h3>'+
  '<p class="small" style="margin-bottom:12px">This imports <code>virtual_lab</code>, defines every agent with its four fields, and sets up the five meetings. Constructing the agents runs on import. The meetings run only when you execute the file, because they call the OpenAI API, which reads your key from the <code>OPENAI_API_KEY</code> environment variable.</p>'+
  '<div class="codeout" tabindex="0" role="group" aria-label="Generated Python file"><pre><code id="bCode"></code></pre></div>'+
  '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:14px">'+
  '<button id="bDownload">Download the Python file</button>'+
  '<button id="bAgain" class="ghost">Start over</button>'+
  '<span class="small" id="bMsg" style="color:var(--sci)"></span></div></div>';

  var code=genPython(S);
  q('bCode').textContent=code;
  q('bAgain').onclick=function(){S={q:"",dom:DEF,team:[],rule:"",tool:"",n:96,nlabel:"",step:0};render()};
  q('bDownload').onclick=function(){
    var blob=new Blob([code],{type:'text/x-python'}),url=URL.createObjectURL(blob);
    var a=document.createElement('a');a.href=url;a.download='virtual_lab_project.py';
    document.body.appendChild(a);a.click();document.body.removeChild(a);
    setTimeout(function(){URL.revokeObjectURL(url);},1000);
    q('bMsg').textContent='Downloaded virtual_lab_project.py';setTimeout(function(){q('bMsg').textContent='';},4000);
  };
}
render();
})();

/* ============ real transcript browser ============ */
(function(){
var root=document.getElementById('txRoot');
if(!root||typeof TRANSCRIPTS==='undefined') return;
var M=TRANSCRIPTS.meetings;
var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');};
var num=function(n){return n.toLocaleString();};

/* ---- markdown-lite: paragraphs, fenced code, lists, headings, bold, inline code ---- */
function inline(t){
  t=esc(t);
  t=t.replace(/`([^`]+)`/g,'<code>$1</code>');
  t=t.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
  return t;
}
function md(src){
  var out='',parts=String(src).split('```');
  for(var i=0;i<parts.length;i++){
    if(i%2===1){
      out+='<pre tabindex="0"><code>'+esc(parts[i].replace(/^[A-Za-z0-9_+-]*\n/,'').replace(/\n+$/,''))+'</code></pre>';
      continue;
    }
    parts[i].split(/\n\s*\n/).forEach(function(b){
      b=b.replace(/^\n+|\n+$/g,''); if(!b) return;
      var lines=b.split('\n');
      if(lines.length===1&&/^#{1,6}\s/.test(lines[0])){out+='<p class="mdh">'+inline(lines[0].replace(/^#{1,6}\s/,''))+'</p>';return;}
      if(lines.every(function(l){return /^\s*[-*]\s+/.test(l);})){
        out+='<ul>'+lines.map(function(l){return '<li>'+inline(l.replace(/^\s*[-*]\s+/,''))+'</li>';}).join('')+'</ul>';return;
      }
      if(lines.every(function(l){return /^\s*\d+[.)]\s+/.test(l);})){
        var start=parseInt(lines[0].match(/\d+/)[0],10);
        out+='<ol start="'+start+'">'+lines.map(function(l){return '<li>'+inline(l.replace(/^\s*\d+[.)]\s+/,''))+'</li>';}).join('')+'</ol>';return;
      }
      out+='<p>'+lines.map(inline).join('<br>')+'</p>';
    });
  }
  return out;
}
function preview(src){
  var lines=String(src).split('\n'),i;
  for(i=0;i<lines.length;i++){var l=lines[i].replace(/^[#>*\-\s`]+/,'').trim();if(l)return l.slice(0,120);}
  return '';
}

var cur=0;

function turnHTML(t){
  var h='<details class="ttn ttn-'+t.k+'">'+
    '<summary><span class="twho" style="color:var(--'+t.k+')">'+esc(t.who)+'</span>'+
    '<span class="tprev">'+esc(preview(t.md))+'</span>'+
    '<span class="tend"><span class="twc">'+num(t.w)+' words</span><span class="tchev" aria-hidden="true">▸</span></span>'+
    '</summary><div class="tbody">'+md(t.md)+'</div></details>';
  if(t.note){
    h+='<div class="tnote"><span class="tnl">The human’s lever here</span>'+
       '<span class="tng">'+esc(t.note.sim)+'</span> '+esc(t.note.lever)+'</div>';
  }
  return h;
}

function renderMeeting(){
  var m=M[cur];
  var head='<div class="thead">'+
    '<span class="tt">'+esc(m.label)+'</span>'+
    '<span class="tm">'+esc(m.type)+'</span>'+
    '<span class="tm">'+m.count+' turns · '+num(m.words)+' words</span>'+
    '<span class="tm">1 of 5 parallel runs</span>'+
    '<a href="'+esc(m.url)+'" target="_blank" rel="noopener">view source</a>'+
    '</div>';
  var ctrl='<div class="tctrl"><button class="ghost" id="txExpand">Expand all</button>'+
    '<button class="ghost" id="txCollapse">Collapse all</button></div>';
  var turns=m.turns.map(turnHTML).join('');
  q('txBody').innerHTML=head+ctrl+turns;
  q('txExpand').onclick=function(){setAll(true);};
  q('txCollapse').onclick=function(){setAll(false);};
}
function setAll(open){
  Array.prototype.forEach.call(q('txBody').querySelectorAll('details.ttn'),function(d){d.open=open;});
}
function q(id){return document.getElementById(id);}

function renderPicker(){
  q('txPick').innerHTML=M.map(function(m,i){
    return '<button class="tphase'+(i===cur?' on':'')+'" data-i="'+i+'" aria-pressed="'+(i===cur)+'">'+
      '<span class="tpn">'+esc(m.phase)+'</span>'+esc(m.label)+'</button>';
  }).join('');
  Array.prototype.forEach.call(q('txPick').querySelectorAll('.tphase'),function(b){
    b.onclick=function(){cur=+b.dataset.i;renderPicker();renderMeeting();};
  });
}

root.innerHTML='<div class="tphases" id="txPick"></div><div id="txBody"></div>';
renderPicker();
renderMeeting();
})();

/* ============ cost and scale model ============ */
(function(){
var root=document.getElementById('costRoot');
if(!root||typeof COST==='undefined') return;
var q=function(i){return document.getElementById(i);};
var st={s:3,r:3,p:5,n:5};

function meetingCalls(type,r,s){ return type==='team' ? r*(s+2)+1 : 2*r+1; }
function fmtTok(t){ return t>=1e6 ? (t/1e6).toFixed(1)+'M' : Math.round(t/1000)+'k'; }
function fmtWall(m){ return m<90 ? m+' min' : (m/60).toFixed(1).replace(/\.0$/,'')+' hr'; }

function compute(){
  var rows=[], calls=0, stages=0;
  for(var i=0;i<st.n && i<COST.pipeline.length;i++){
    var ph=COST.pipeline[i];
    var r=(ph.rounds===null)?st.r:ph.rounds;
    var par=ph.parallel?st.p:1;
    var run=meetingCalls(ph.type,r,st.s);
    var merge=par>1?meetingCalls('team',r,0):0;   // merge is a lead + critic meeting = 2*rounds + 1
    var c=ph.count*(par*run+merge);
    calls+=c; stages+=(par>1?2:1);
    rows.push({name:ph.name,type:ph.type,rounds:r,runs:par,count:ph.count,calls:c});
  }
  var outTok=calls*COST.avgOut, inTok=calls*COST.avgIn;
  var dollars=inTok*COST.pricing.inPerM/1e6 + outTok*COST.pricing.outPerM/1e6;
  return {rows:rows,calls:calls,tok:outTok+inTok,dollars:dollars,words:Math.round(outTok*COST.wordsPerToken),wallMin:stages*COST.minPerStage};
}

function update(){
  st.s=+q('cS').value; st.r=+q('cR').value; st.p=+q('cP').value; st.n=+q('cN').value;
  q('cSv').textContent=st.s; q('cRv').textContent=st.r; q('cPv').textContent=st.p; q('cNv').textContent=st.n;
  var d=compute();
  q('cStats').innerHTML=[
    ['Model calls', d.calls.toLocaleString()],
    ['Est. tokens', fmtTok(d.tok)],
    ['Est. cost', '$'+d.dollars.toFixed(2)],
    ['Wall clock', '~'+fmtWall(d.wallMin)]
  ].map(function(x){return '<div><b>'+x[1]+'</b><span>'+x[0]+'</span></div>';}).join('');
  q('cBreak').innerHTML=
    '<tr><th>Phase</th><th>Meeting</th><th class="n">Rounds</th><th class="n">Runs</th><th class="n">Calls</th></tr>'+
    d.rows.map(function(x){return '<tr><td>'+x.name+(x.count>1?' ×'+x.count:'')+'</td><td>'+x.type+'</td><td class="n">'+x.rounds+'</td><td class="n">'+x.runs+(x.runs>1?'+1':'')+'</td><td class="n">'+x.calls.toLocaleString()+'</td></tr>';}).join('')+
    '<tr class="tot"><td>Total</td><td></td><td class="n"></td><td class="n"></td><td class="n">'+d.calls.toLocaleString()+'</td></tr>';
  q('cCompare').textContent='Published nanobody design phase: about '+COST.published.calls+' model calls and '+COST.published.words.toLocaleString()+' agent words. This estimate: '+d.calls.toLocaleString()+' calls, '+d.words.toLocaleString()+' agent words.';
}

root.innerHTML=
  '<div class="ctrlbar">'+
  '<div><label class="f" for="cS">Scientist agents <span id="cSv">3</span></label><input type="range" id="cS" min="1" max="6" step="1" value="3"></div>'+
  '<div><label class="f" for="cR">Rounds per meeting <span id="cRv">3</span></label><input type="range" id="cR" min="1" max="5" step="1" value="3"></div>'+
  '<div><label class="f" for="cP">Parallel runs <span id="cPv">5</span></label><input type="range" id="cP" min="1" max="5" step="1" value="5"></div>'+
  '<div><label class="f" for="cN">Phases <span id="cNv">5</span></label><input type="range" id="cN" min="1" max="5" step="1" value="5"></div>'+
  '</div>'+
  '<div class="stats" id="cStats"></div>'+
  '<div style="margin-top:14px"><button id="cPreset" class="ghost">Load the nanobody project</button></div>'+
  '<div class="cbreakwrap" tabindex="0" role="group" aria-label="Cost breakdown by phase"><table class="cbreak"><tbody id="cBreak"></tbody></table></div>'+
  '<p class="cnote" id="cCompare"></p>'+
  '<div class="assume"><dl>'+
    '<dt>Model calls</dt><dd>Team meeting: one opening by the PI, then rounds × (scientists + critic + PI), which is rounds × (scientists + 2) + 1. Individual meeting: one opening, then rounds × (agent + critic), which is 2 × rounds + 1. Each parallel phase adds one merge meeting. These match the real transcripts: project specification is 16 calls at 3 scientists and 3 rounds.</dd>'+
    '<dt>Pipeline</dt><dd>Team selection and workflow design are single-response meetings. Project specification and tools selection are team meetings. Tools implementation is three individual meetings, one per tool. Parallel runs apply to every phase except workflow design.</dd>'+
    '<dt>Tokens</dt><dd>About '+COST.avgOut+' output and '+COST.avgIn.toLocaleString()+' input tokens per call. Output is set so the nanobody configuration reproduces the published '+COST.published.words.toLocaleString()+' agent words. Input is a rough average, since a meeting’s context grows as it runs.</dd>'+
    '<dt>Pricing</dt><dd>'+COST.pricing.model+' at $'+COST.pricing.inPerM+' per million input tokens and $'+COST.pricing.outPerM+' per million output tokens, as of '+COST.pricing.dated+'. Update the constant in <code>data.js</code> when prices change.</dd>'+
    '<dt>Wall clock</dt><dd>About '+COST.minPerStage+' minutes per meeting stage. Phases run in sequence; parallel runs and the per-tool meetings overlap, so only the number of stages drives the clock.</dd>'+
  '</dl></div>';

['cS','cR','cP','cN'].forEach(function(id){q(id).oninput=update;});
q('cPreset').onclick=function(){q('cS').value=3;q('cR').value=3;q('cP').value=5;q('cN').value=5;update();};
update();
})();
