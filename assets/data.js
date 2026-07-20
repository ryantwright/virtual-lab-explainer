/* The Virtual Lab explainer — content and data.
   Behavior is in app.js. This file loads first so app.js can read these globals.
   Reconstructed simulator dialogue, not a transcript. See CONTENT.md. */

/* ---- hero plate: control wells and hit wells ---- */
var CTRL=[3,29,64,90], HIT=[41,76];

/* ---- meeting simulator: agent roles ---- */
var PI={n:"PI agent",k:"pi"},IM={n:"Immunologist",k:"sci"},ML={n:"ML Specialist",k:"sci"},CB={n:"Comp. Biologist",k:"sci"},SC={n:"Scientific Critic",k:"crit"};

/* ---- meeting simulator: the three meetings (agenda, opening, rounds, close, parallel variants) ---- */
var P=[
{name:"Team selection",type:"Individual meeting",team:[PI],
agenda:"Given a short background on binder design for the KP.3 spike, define a team of three scientist agents. Use the same four fields you were defined with: title, expertise, goal, role.",
open:{a:PI,w:900,t:"Proposing three agents. Computational Biologist, expertise in structural modeling of protein complexes, goal is reliable structure-based evaluation of candidates. Machine Learning Specialist, expertise in algorithms for protein-ligand interaction and optimization. Immunologist, expertise in antibody engineering and epitope characterization, goal is biological plausibility of every design decision."},
rounds:[
 [{a:SC,w:420,t:"Two of your three titles are vague enough to be interchangeable. \u201cMachine learning algorithms and data analysis\u201d describes half of science. Tie each expertise to the actual object being designed or the agent will produce generic advice."},
  {a:PI,w:700,t:"Tightened. Machine Learning Specialist expertise is now developing algorithms for protein-ligand interactions and optimization. Immunologist expertise is now antibody and nanobody design against viral antigens."}],
 [{a:SC,w:380,t:"Better. You still have no one whose job is to say no to a structure prediction. The Computational Biologist owns the modeling and the evaluation of that same modeling, which is a conflict."},
  {a:PI,w:650,t:"Accepted in part. I am keeping three agents for tractability and relying on you for adversarial review rather than adding a fourth scientist."}],
 [{a:SC,w:300,t:"Reasonable. Noted for the record that model criticism is now my responsibility alone."},
  {a:PI,w:520,t:"Agreed. Team is final."}]],
close:{a:PI,w:600,t:"Final team: Immunologist, Machine Learning Specialist, Computational Biologist. Each carries a title, expertise, goal, and role, and will be prompted with those fields in every subsequent meeting."},
variants:["Computational Biologist, AI/ML Specialist, Immunologist","Computational Biologist, Immunologist, Machine Learning Specialist","Computational Biologist, Virologist, Antibody Engineer","Immunologist, Structural Biologist, Machine Learning Specialist","Computational Biologist, Structural Biologist, Immunologist"],
merged:"Immunologist, Machine Learning Specialist, Computational Biologist. The merge takes the majority team and also picks the sharpest wording for each field. The ML Specialist\u2019s expertise comes from run 2, which named protein-ligand optimization instead of generic data analysis."},

{name:"Project specification",type:"Team meeting",team:[PI,IM,ML,CB],
agenda:"Decide the modality and design strategy for a binder against the KP.3 spike RBD. Answer three questions before the meeting closes. Antibodies or nanobodies? De novo or modify existing? If modifying, which three or four scaffolds? Choose only one option per question.",
open:{a:PI,w:380,t:"Three decisions on the table and I want commitments, not options. Speak from your own discipline. If you think the honest answer is to do both, say why and then pick one anyway."},
rounds:[
 [{a:IM,w:430,t:"Nanobodies. Single-domain fragments reach conserved and cryptic epitopes on the RBD that a full IgG cannot, they are stable, and they express in E. coli. On strategy, modify known binders. We inherit validated folds and published complexes instead of gambling on a fresh scaffold."},
  {a:ML,w:410,t:"Nanobodies, for a modeling reason as much as a biological one. About 120 residues means the mutation space is enumerable and structure prediction is far more reliable than for a paired heavy and light chain. Modifying also gives us a wild-type reference to score every mutant against."},
  {a:CB,w:400,t:"Modifying gives us starting structures, which matters because everything downstream needs a nanobody-RBD complex to score. My concern is that any single scoring function will be gamed. Plan for several orthogonal signals from the start."},
  {a:SC,w:520,t:"Nobody has defined improved binding. Improved against KP.3, retained against the ancestral strain, or both? Fix it now or the pipeline optimizes the wrong quantity for four rounds. Second, leveraging established data is doing a lot of work in that sentence. Name the scaffolds and say what structural evidence exists for each."},
  {a:PI,w:420,t:"Converging on nanobodies and on modification. Taking the critique: the objective is gained or improved binding to KP.3 while retaining ancestral binding, and we carry both. Round two, name three to four scaffolds and say where on the molecule you would concentrate mutations."}],
 [{a:IM,w:440,t:"Ty1, H11-D4, Nb21, VHH-72. All four are characterized against the ancestral spike, all have deposited structures, and they engage distinct epitopes, so we are not betting on one binding mode. Concentrate on the CDR loops and the residues in contact with the RBD."},
  {a:ML,w:400,t:"Four scaffolds also gives four independent optimization runs, which is a hedge. I propose one mutation per round, scored, survivors carried forward. Every step stays attributable to a single change."},
  {a:CB,w:390,t:"Support. Add framework residues near the interface, not only CDRs. The newer variants have picked up charge changes, and peripheral electrostatics can matter more than contact geometry."},
  {a:SC,w:470,t:"The four-scaffold plan is sound, but note what you have just committed to. Greedy single-mutation hill climbing will miss compensating pairs by construction. Either accept the limitation on the record or budget for a combinatorial step."},
  {a:PI,w:400,t:"Accepted, on the record, with the tradeoff stated. Round three, final objections only."}],
 [{a:IM,w:300,t:"None. Flagging that a mutation which improves predicted affinity can still destroy expression. Keep that in view when we choose what to synthesize."},
  {a:ML,w:280,t:"None. I want a wild-type score computed in round zero so every later comparison is anchored to something real."},
  {a:CB,w:250,t:"None."},
  {a:SC,w:280,t:"None, with the prior caveats standing."},
  {a:PI,w:320,t:"Closing."}]],
close:{a:PI,w:760,t:"Recommendation. Modality: nanobodies, for stability, tissue penetration, and access to conserved and cryptic epitopes. Strategy: modify existing nanobodies rather than de novo design. Scaffolds: Ty1, H11-D4, Nb21, VHH-72. Focus: residues contributing to RBD binding affinity. Objective: gain or improve binding to the KP.3 RBD while retaining ancestral binding."},
variants:["Nanobodies, modify existing, Ty1 / H11-D4 / Nb21 / VHH-72","Nanobodies, modify existing, Ty1 / Nb21 / VHH-72","Nanobodies, hybrid de novo and modification","Nanobodies, modify existing, Ty1 / H11-D4 / Nb21 / VHH-72 / Nb6","Nanobodies, modify existing, H11-D4 / Nb21 / VHH-72"],
merged:"Nanobodies, modify existing, on Ty1 / H11-D4 / Nb21 / VHH-72. The merge drops run 3\u2019s hedge, which ignored the choose-only-one rule, and keeps the four-scaffold set that three of five runs converged on."},

{name:"ESM implementation",type:"Individual meeting",team:[ML],
agenda:"Write a Python script that takes a nanobody sequence and returns the ESM log-likelihood ratio for every possible single point mutation. Rules: document every function, define everything you use, leave no placeholders.",
open:{a:ML,w:1150,t:"Script with three functions. A main entry point, an argument parser for the input sequence and output path, and a scoring function that computes a log-likelihood ratio per position. Output is a CSV ranked by ratio, descending."},
rounds:[
 [{a:SC,w:480,t:"The scoring function returns random numbers. The agenda asks for ESM log-likelihoods and that component is not implemented, which makes everything downstream noise. You also never name the checkpoint, and the ratio is ambiguous. Is the numerator the probability of the mutant residue under the mutant sequence, or under the input sequence? Those are different quantities and the choice changes the ranking."},
  {a:ML,w:1250,t:"Corrected. Added get_esm_log_likelihoods, which loads a pretrained ESM model, runs a forward pass, and takes a log-softmax over the vocabulary at each position. The ratio is log p of the mutant residue given the mutant sequence, minus log p of the original residue given the input sequence. Checkpoint is named explicitly."}],
 [{a:SC,w:440,t:"Better. Two things left. You run one forward pass per candidate, which is nineteen times the sequence length of passes for no reason. Batch them. And there is no handling for a sequence containing a non-canonical residue, which will fail silently rather than loudly."},
  {a:ML,w:980,t:"Batched the forward passes and added input validation that rejects non-canonical residues with an explicit error. 130 lines."}],
 [{a:SC,w:360,t:"Acceptable. Docstrings on two helpers still describe arguments that no longer exist after the refactor."},
  {a:ML,w:620,t:"Docstrings corrected to match the current signatures."}]],
close:{a:ML,w:700,t:"Final: a 130-line script with three functions. Loads ESM-1b, batched inference, validates input, writes a CSV of every single point mutation ranked by log-likelihood ratio against the input sequence."},
variants:["Correct ESM load, placeholder ratio math","Correct ESM load and correct ratio, unbatched","Placeholder scores throughout","Correct load and ratio, batched, no validation","Correct throughout but undocumented"],
merged:"The merged script takes the working ESM loading and ratio math from runs 2 and 4. This is the clearest case for parallelism: three of five runs shipped code that would have produced meaningless rankings."}];

/* ---- meeting simulator: decision gates (where a human researcher holds a lever) ---- */
var GATES=[
[
 {at:'open',q:"Three agents, all computational or biological. Anyone missing?",o:[
  {l:"Approve the team as proposed",c:"You inherit the PI\u2019s read of the problem. Usually fine, occasionally expensive."},
  {l:"Add someone who owns the wet-lab validation",c:"The team now has a member who will object when a design cannot be expressed. In the published run, six of 92 designs barely expressed at all."},
  {l:"Add a fourth whose only job is to reject models",c:"You have doubled your critique capacity and added roughly a fifth to every meeting\u2019s token cost."}]},
 {at:'close',q:"Accept this team and lock it for the whole project?",o:[
  {l:"Accept",c:"Locked. Every later meeting inherits these four fields, so an error here propagates through all five phases."},
  {l:"Run team selection five more times and merge",c:"Worth it here. Across five runs the published project got five different teams, including a virologist and an antibody engineer that did not survive the merge.",m:1}]}
],
[
 {at:'open',q:"Your agenda does not say what to do if the team cannot agree. Add a rule before round one?",o:[
  {l:"Add: choose only one option per question",c:"Attached. This is the rule the published project needed. Without it the team kept recommending both approaches."},
  {l:"Leave it open and see what they do",c:"The team will hedge, and you will read back a recommendation you cannot execute.",f:'hedge'},
  {l:"Add: reject anything we cannot start this month",c:"Attached. Feasibility now outranks ambition, which narrows the search before it begins."}]},
 {at:'critic',r:1,q:"The critic just said nobody defined improved binding. That is your call, not the team\u2019s.",o:[
  {l:"Improved against the new variant only",c:"Narrower target, faster loop. You are accepting the risk of losing binding to the original strain."},
  {l:"Improved against the new variant, retained against the original",c:"What the published project chose. Harder, and the reason 44 of 46 designs on two scaffolds kept their original binding."},
  {l:"Let the PI decide",c:"The PI takes the broader objective. You now own a constraint you did not choose."}]},
 {at:'critic',r:2,q:"The critic named a real limit. Greedy single-mutation search cannot find pairs that only work together.",o:[
  {l:"Accept it and move on",c:"What the published project did, with the tradeoff stated on the record rather than buried."},
  {l:"Add a combinatorial round",c:"Roughly five times the folding cost. Check your compute allocation before you commit to this."},
  {l:"Send it back for a different search strategy",c:"Two more meetings before anyone writes a line of code."}]},
 {at:'close',q:"You have a recommendation. What now?",o:[
  {l:"Accept it and move to tools selection",c:"Phase two closed for about 90 model calls."},
  {l:"Run this meeting five times and merge",c:"Variance across runs is real. Here is what the other four produced.",m:1},
  {l:"Reject it and rewrite the agenda",c:"You pay for the meeting twice. Sometimes that is the right call."}]}
],
[
 {at:'open',q:"You have 130 lines of Python. Do you read it?",o:[
  {l:"Read it line by line",c:"Good. The scoring function returns random numbers. Everything downstream would have been noise.",f:'caught'},
  {l:"Skim the structure",c:"Structure is fine. The scoring function returns random numbers and you did not see it.",f:'missed'},
  {l:"Skip it, that is what the critic is for",c:"A reasonable division of labor, right up until the critic is not in the room.",f:'missed'}]},
 {at:'critic',r:2,q:"The critic wants batching and input validation. Neither one is the science.",o:[
  {l:"Fix both",c:"Correct. Validation fails loudly on bad input, and batching turns a two-hour scan into a few minutes."},
  {l:"Validation only, batching is a speed problem",c:"Defensible. The scan runs nineteen forward passes per residue, so budget the wall clock."},
  {l:"Neither, ship it",c:"The script works and takes roughly forty times longer than it needs to."}]},
 {at:'close',q:"Accept the script and move to the next tool?",o:[
  {l:"Accept",c:"One of three tools done. Two more individual meetings to go."},
  {l:"Run five in parallel and merge",c:"The clearest case for parallelism in the whole project.",m:1}]}
]
];

/* ---- design loop funnel: round-by-round numbers ---- */
var D=[
{c:"Round 0 establishes the baseline. No mutations. The wild-type nanobody is folded against the KP.3 receptor binding domain and scored, so every later candidate has something real to beat.",
 s:[["0","no mutations yet"],["1","wild-type complex"],["1","baseline energy"],["1","reference score"]]},
{c:"Round 1 enumerates every single point mutation to the wild-type sequence. ESM ranks all of them, and only the top twenty are worth the cost of folding.",
 s:[["\u22482,300","single mutants scored"],["20","complexes predicted"],["20","binding energies"],["5","carried forward"]]},
{c:"Round 2 starts from the five survivors. Each gets its own full mutational scan, so the pool widens again before it narrows.",
 s:[["\u224811,500","single mutants scored"],["100","complexes predicted"],["100","binding energies"],["5","carried forward"]]},
{c:"Round 3 repeats the cycle. Candidates now carry three accumulated mutations, and interface confidence and binding energy both keep improving.",
 s:[["\u224811,500","single mutants scored"],["100","complexes predicted"],["100","binding energies"],["5","carried forward"]]},
{c:"Round 4 is the last cycle. Afterwards every candidate from every round is rescored against the wild type rather than its own parent, so mutants with different mutation counts can be compared fairly. The top 23 per scaffold go to the bench.",
 s:[["\u224811,500","single mutants scored"],["100","complexes predicted"],["100","binding energies"],["23","selected for synthesis"]]}];
var NAMES=[["ESM-1b","--pi"],["AlphaFold-Multimer","--sci"],["Rosetta","--crit"],["Weighted score","--ink"]];
var BGS=["--pi-bg","--sci-bg","--crit-bg","--paper-2"];

/* ---- builder: domain classifier, fallback, presets, step labels ---- */
var DOM=[
{k:/protein|binder|antibody|nanobody|enzyme|peptide|epitope|ligand|fold/i,d:"protein design",t:["Structural Biologist","Machine Learning Specialist","Protein Engineer"],o:["ESM-2 for sequence likelihood","AlphaFold-Multimer for complex structure","Rosetta for binding energy","ProteinMPNN for inverse folding"],v:"expression and a binding assay",h:"AlphaFold-Multimer needs sustained GPU time, and Rosetta needs a license for commercial use"},
{k:/material|batter|catalyst|alloy|polymer|semiconduct|crystal|electrolyte/i,d:"materials discovery",t:["Computational Materials Scientist","Machine Learning Specialist","Synthetic Chemist"],o:["Materials Project API for known phases","DFT via VASP or Quantum ESPRESSO","MACE or M3GNet interatomic potentials","pymatgen for structure handling"],v:"synthesis and characterization",h:"DFT at this scale needs a cluster allocation, and VASP is licensed"},
{k:/outbreak|epidem|pandemic|transmission|incidence|vaccin|surveillance|infectious/i,d:"epidemiology",t:["Infectious Disease Epidemiologist","Biostatistician","Machine Learning Specialist"],o:["compartmental SEIR models","Stan or PyMC for inference","phylogenetic reconstruction","case surveillance and sequence feeds"],v:"a held-out forecast window",h:"full Bayesian inference on the largest model will not finish on a laptop"},
{k:/gene|genom|transcript|crispr|\brna\b|variant|sequencing|single.cell/i,d:"genomics",t:["Molecular Biologist","Bioinformatician","Machine Learning Specialist"],o:["Scanpy or Seurat for cell-level analysis","Enformer or Borzoi for regulatory prediction","DESeq2 or limma for differential testing","Ensembl and GTEx as reference"],v:"validation in an independent cohort",h:"the large sequence models need GPU inference and a lot of storage"},
{k:/market|firm|price|wage|labor|labour|econom|financ|\btrade\b|productivit|hiring|employ/i,d:"empirical economics",t:["Applied Econometrician","Labor Economist","Data Engineer"],o:["staggered difference-in-differences estimators","synthetic control","Compustat, CRSP, and job posting panels","fixest or PyFixest"],v:"placebo tests and pre-trend checks",h:"the licensed panel data is the binding constraint, not compute"},
{k:/climate|carbon|ocean|atmospher|emission|warming|weather|hydrolog/i,d:"climate science",t:["Climate Modeler","Atmospheric Scientist","Machine Learning Specialist"],o:["CMIP6 model ensembles","xarray and ESMValTool","GraphCast or Pangu-Weather emulators","ERA5 reanalysis"],v:"hindcast skill against observations",h:"the CMIP6 ensemble is terabytes before you compute anything"},
{k:/neuro|brain|cortex|neuron|cognit|fmri|\beeg\b|synap/i,d:"neuroscience",t:["Systems Neuroscientist","Computational Neuroscientist","Machine Learning Specialist"],o:["MNE-Python or nilearn","Allen Brain Atlas reference data","Kilosort for spike sorting","encoding and decoding models"],v:"replication in a second recording session",h:"spike sorting a full session is an overnight job"},
{k:/security|cyber|phish|threat|breach|malware|vulnerab|insider|attack/i,d:"security research",t:["Security Researcher","Behavioral Scientist","Data Engineer"],o:["MITRE ATT&CK for technique mapping","SIEM telemetry extraction","validated survey instrumentation","gradient-boosted detection baselines"],v:"a preregistered field study",h:"the telemetry is sensitive, and access review will take longer than the modeling"},
{k:/student|learn|teach|classroom|curricul|pedagog|educat|tutor/i,d:"learning science",t:["Learning Scientist","Educational Psychologist","Data Scientist"],o:["item response theory models","LMS clickstream extraction","randomized assignment infrastructure","Bayesian knowledge tracing"],v:"a randomized classroom trial",h:"the randomization infrastructure has to exist before any of this runs"},
{k:/\bdrug\b|compound|molecul|inhibitor|pharmac|docking|admet|toxicit/i,d:"small molecule discovery",t:["Medicinal Chemist","Computational Chemist","Machine Learning Specialist"],o:["RDKit for cheminformatics","AutoDock Vina for docking","ChEMBL as the activity reference","Chemprop or a graph neural network"],v:"a dose-response assay",h:"exhaustive docking over a large library needs a cluster"}];
var DEF={d:"your domain",t:["Domain Scientist","Computational Scientist","Machine Learning Specialist"],o:["an established modeling package in your field","a published benchmark dataset","a statistical validation framework"],v:"an independent validation step",h:"one of these will not run on the hardware you actually have"};
var PRE=["Design nanobody binders to the latest SARS-CoV-2 spike variant.","Find solid electrolyte candidates for a sodium-ion battery that stay stable above 4 volts.","Estimate how generative AI exposure changed hiring at US public firms after 2022.","Identify which security awareness interventions actually reduce phishing click rates."];
var STEPS=["Question","Team","Agenda rule","Tools","Budget","Run"];

/* ---- cost and scale model. Update these constants; the page shows the pricing date. ---- */
var COST={
  pricing:{model:"gpt-5.2", inPerM:1.75, outPerM:14, dated:"December 30, 2025"},
  avgOut:530,          // output tokens per call, set so the nanobody config reproduces 122,462 agent words
  avgIn:4000,          // input tokens per call; a meeting's context accumulates, so this is a rough average
  wordsPerToken:0.75,
  minPerStage:7,       // wall clock per sequential meeting stage; the paper reports a few minutes each
  published:{calls:300, words:122462},   // the design phase, as reported elsewhere on this page
  /* The five-phase pipeline the agents run. type drives the call formula; rounds null means "use the rounds slider". */
  pipeline:[
    {name:"Team selection",        type:"individual", rounds:0,    parallel:true,  count:1},
    {name:"Project specification", type:"team",       rounds:null, parallel:true,  count:1},
    {name:"Tools selection",       type:"team",       rounds:null, parallel:true,  count:1},
    {name:"Tools implementation",  type:"individual", rounds:null, parallel:true,  count:3},
    {name:"Workflow design",       type:"individual", rounds:0,    parallel:false, count:1}
  ]
};

