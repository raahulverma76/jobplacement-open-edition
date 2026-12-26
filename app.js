(() => {
  'use strict';
  const M=JobMatcher;
  const sampleJobs=[
    {job_id:'J-001',role:'Accounts Executive',city:'Ludhiana',min_experience:2,salary_min:18000,salary_max:26000},
    {job_id:'J-002',role:'Showroom Sales',city:'Ludhiana',min_experience:1,salary_min:12000,salary_max:18000},
    {job_id:'J-003',role:'Quality Engineer',city:'Jalandhar',min_experience:2,salary_min:20000,salary_max:30000},
    {job_id:'J-004',role:'Data Entry Operator',city:'Ludhiana',min_experience:0,salary_min:12000,salary_max:17000},
  ];
  const sampleCandidates=[
    {candidate_id:'C-001',role:'Accounts Executive',city:'Ludhiana',experience:3,expected_salary:24000,available:true},
    {candidate_id:'C-002',role:'Accounts Executive',city:'Ludhiana',experience:1,expected_salary:22000,available:true},
    {candidate_id:'C-003',role:'Accounts Executive',city:'Jalandhar',experience:4,expected_salary:25000,available:false},
    {candidate_id:'C-004',role:'Accounts Assistant',city:'Ludhiana',experience:2,expected_salary:18000,available:true},
    {candidate_id:'C-005',role:'Showroom Sales',city:'Ludhiana',experience:2,expected_salary:16000,available:true},
    {candidate_id:'C-006',role:'Quality Engineer',city:'Jalandhar',experience:3,expected_salary:28000,available:true},
    {candidate_id:'C-007',role:'Data Entry Operator',city:'Ludhiana',experience:1,expected_salary:15000,available:true},
    {candidate_id:'C-008',role:'Accounts Executive',city:'Ludhiana',experience:5,expected_salary:30000,available:false},
  ];
  const $=id=>document.getElementById(id);
  const money=value=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(value);
  const element=(tag,text,className)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(className)node.className=className;return node;};
  let jobs=[], candidates=[], selectedJobId='', shortlist=new Set(), importedJobs=false, importedCandidates=false;
  const selectJob=()=>jobs.find(x=>x.job_id===selectedJobId);
  const showMessage=(text,error=false)=>{$('feedback').textContent=text;$('feedback').classList.toggle('error',error);};
  function reset(){jobs=sampleJobs.map(x=>({...x}));candidates=sampleCandidates.map(x=>({...x}));selectedJobId=jobs[0].job_id;shortlist=new Set();importedJobs=importedCandidates=false;$('threshold').value='50';$('available-only').checked=false;$('search-jobs').value='';showMessage('');render();}
  function renderJobs(){
    const value=$('search-jobs').value.trim().toLowerCase();
    const visible=jobs.filter(j=>`${j.role} ${j.city}`.toLowerCase().includes(value));
    const list=$('jobs-list');list.replaceChildren();
    $('jobs-label').textContent=`${visible.length} of ${jobs.length}`;
    for(const job of visible){
      const button=element('button',undefined,'job-card'+(job.job_id===selectedJobId?' selected':''));
      button.type='button';button.setAttribute('aria-pressed',String(job.job_id===selectedJobId));
      button.append(element('strong',job.role),element('small',`${job.city} · ${job.min_experience}+ years`),element('span',`${money(job.salary_min)} – ${money(job.salary_max)}`,'salary'));
      button.addEventListener('click',()=>{if(selectedJobId!==job.job_id){selectedJobId=job.job_id;shortlist.clear();render();}});
      list.append(button);
    }
    if(!visible.length)list.append(element('p','No jobs match your search.','empty'));
  }
  function renderResults(){
    const job=selectJob();const results=M.rank(job,candidates,{minimum:Number($('threshold').value),availableOnly:$('available-only').checked});
    $('selected-job-description').textContent=job?`${job.role} · ${job.city} · ${job.job_id}`:'Select a job to view matches';
    const tbody=$('results');tbody.replaceChildren();
    for(const result of results){
      const {candidate:c,score,parts}=result;const tr=element('tr');
      const input=element('input');input.type='checkbox';input.checked=shortlist.has(c.candidate_id);input.setAttribute('aria-label',`Shortlist ${c.candidate_id}`);
      input.addEventListener('change',()=>{if(input.checked)shortlist.add(c.candidate_id);else shortlist.delete(c.candidate_id);updateMetrics(results.length);});
      const td=element('td');td.append(input);tr.append(td);
      const info=element('td');info.append(element('strong',c.candidate_id),element('small',c.role),element('small',c.available?'Available now':'Not immediately available'));tr.append(info);
      tr.append(element('td',c.city),element('td',`${c.experience} yr`),element('td',money(c.expected_salary)));
      const scoreCell=element('td');const badge=element('span',`${score}%`,'score '+(score>=75?'high':score>=50?'medium':''));badge.title=`Role ${parts.role}/40; city ${parts.city}/25; experience ${parts.experience}/20; salary ${parts.salary}/15`;scoreCell.append(badge);tr.append(scoreCell);tbody.append(tr);
    }
    $('empty-message').hidden=results.length!==0;updateMetrics(results.length);
  }
  function updateMetrics(matches){$('job-count').textContent=jobs.length;$('candidate-count').textContent=candidates.length;$('match-count').textContent=matches;$('selected-count').textContent=shortlist.size;$('export').disabled=!shortlist.size;}
  function render(){$('data-label').textContent=importedJobs||importedCandidates?'Local CSV data loaded':'Demo data loaded';renderJobs();renderResults();}
  async function handleFile(event,kind){
    const file=event.target.files?.[0];if(!file)return;
    try{
      if(file.size>5*1024*1024)throw new Error('Choose a CSV file smaller than 5 MB.');
      const items=M.importCSV(await file.text(),kind);
      if(kind==='jobs'){jobs=items;selectedJobId=jobs[0]?.job_id??'';importedJobs=true;$('search-jobs').value='';}
      else{candidates=items;importedCandidates=true;}
      shortlist.clear();render();showMessage(`Imported ${items.length} ${kind} into this browser tab.`);
    }catch(error){showMessage(error.message,true);}finally{event.target.value='';}
  }
  function downloadShortlist(){
    const job=selectJob();if(!job)return;
    const rows=M.rank(job,candidates).filter(r=>shortlist.has(r.candidate.candidate_id)).map(r=>({job_id:job.job_id,candidate_id:r.candidate.candidate_id,role:r.candidate.role,city:r.candidate.city,experience:r.candidate.experience,expected_salary:r.candidate.expected_salary,match_score:r.score}));
    if(!rows.length)return;
    const csv=M.toCSV(rows,['job_id','candidate_id','role','city','experience','expected_salary','match_score']);
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=element('a');a.href=url;a.download='shortlist.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    showMessage(`Exported ${rows.length} shortlisted profiles as CSV.`);
  }
  $('search-jobs').addEventListener('input',renderJobs);$('threshold').addEventListener('change',renderResults);$('available-only').addEventListener('change',renderResults);$('reset').addEventListener('click',reset);$('job-file').addEventListener('change',event=>handleFile(event,'jobs'));$('candidate-file').addEventListener('change',event=>handleFile(event,'candidates'));$('export').addEventListener('click',downloadShortlist);reset();
})();
