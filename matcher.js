(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.JobMatcher = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const JOB_HEADERS = ['job_id','role','city','min_experience','salary_min','salary_max'];
  const CANDIDATE_HEADERS = ['candidate_id','role','city','experience','expected_salary','available'];
  const normalize = value => String(value ?? '').trim().toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ');
  const tokens = value => new Set(normalize(value).split(' ').filter(Boolean));
  function roleMatch(a,b) {
    const x = tokens(a), y = tokens(b);
    if (!x.size || !y.size) return 0;
    if (normalize(a) === normalize(b)) return 40;
    const overlap = [...x].filter(t => y.has(t)).length;
    return Math.round(40 * overlap / Math.max(x.size,y.size));
  }
  function score(job, candidate) {
    const parts = {
      role: roleMatch(job.role,candidate.role),
      city: normalize(job.city) === normalize(candidate.city) ? 25 : 0,
      experience: candidate.experience >= job.min_experience ? 20 : 0,
      salary: candidate.expected_salary <= job.salary_max ? 15 : 0,
    };
    return { score: Object.values(parts).reduce((a,b)=>a+b,0), parts };
  }
  function rank(job, candidates, options={}) {
    if (!job) return [];
    const minimum = Number(options.minimum ?? 0);
    return candidates.filter(c=>!options.availableOnly || c.available)
      .map(candidate=>({candidate,...score(job,candidate)}))
      .filter(result=>result.score>=minimum)
      .sort((a,b)=>b.score-a.score || a.candidate.candidate_id.localeCompare(b.candidate.candidate_id));
  }
  function parseCSV(source) {
    const text = String(source).replace(/^\uFEFF/, '');
    const rows=[]; let row=[], field='', quoted=false, closedQuote=false;
    for(let i=0;i<text.length;i++) {
      const ch=text[i];
      if(quoted) {
        if(ch==='"' && text[i+1]==='"'){field+='"';i++;}
        else if(ch==='"'){quoted=false;closedQuote=true;}
        else field+=ch;
      } else if(ch==='"') {
        if(field || closedQuote) throw new Error('Unexpected quote in CSV.');
        quoted=true;
      } else if(ch===',') {row.push(field);field='';closedQuote=false;}
      else if(ch==='\n'||ch==='\r') {
        if(ch==='\r' && text[i+1]==='\n') i++;
        row.push(field); if(row.some(v=>v.trim()!=='')) rows.push(row); row=[];field='';closedQuote=false;
      } else {if(closedQuote) throw new Error('Unexpected text after a quoted CSV field.');field+=ch;}
    }
    if(quoted) throw new Error('Unclosed quoted CSV field.');
    row.push(field);if(row.some(v=>v.trim()!==''))rows.push(row);
    if(!rows.length) throw new Error('CSV is empty.');
    return rows;
  }
  function importCSV(source,kind) {
    if(!['jobs','candidates'].includes(kind)) throw new Error('Unknown import type.');
    const keys=kind==='jobs'?JOB_HEADERS:CANDIDATE_HEADERS;
    const rows=parseCSV(source);
    const headers=rows.shift().map(v=>v.trim().toLowerCase());
    if(headers.length!==keys.length || new Set(headers).size!==keys.length || keys.some(k=>!headers.includes(k)))
      throw new Error('Unexpected columns. Use the exact sample CSV headers; do not include names, phone numbers, email addresses or additional fields.');
    if(rows.length>20000) throw new Error('A maximum of 20,000 rows may be imported.');
    if(!rows.length) throw new Error('CSV has no data rows.');
    const seen=new Set();
    return rows.map((cells,index)=>{
      const n=index+2;
      if(cells.length!==headers.length) throw new Error(`Row ${n}: column count does not match headers.`);
      const obj=Object.fromEntries(headers.map((k,i)=>[k,cells[i].trim()]));
      const idKey=kind==='jobs'?'job_id':'candidate_id';
      const pattern=kind==='jobs'?/^J-[A-Z0-9]{3,20}$/:/^C-[A-Z0-9]{3,20}$/;
      if(!pattern.test(obj[idKey]) || /\d{7,}/.test(obj[idKey]) || seen.has(obj[idKey])) throw new Error(`Row ${n}: use a unique pseudonymous ID such as ${kind==='jobs'?'J-001':'C-001'}.`);
      seen.add(obj[idKey]);
      for(const key of ['role','city']) {
        if(!obj[key] || obj[key].length>80 || /[\r\n@]|\d{7,}/.test(obj[key]) || /^[=+\-@]/.test(obj[key]))
          throw new Error(`Row ${n}: invalid ${key}; do not include personal identifiers.`);
      }
      const numbers=kind==='jobs'?['min_experience','salary_min','salary_max']:['experience','expected_salary'];
      for(const key of numbers) {
        if(obj[key]==='' || !/^\d+(?:\.\d+)?$/.test(obj[key]) || !Number.isFinite(Number(obj[key]))) throw new Error(`Row ${n}: ${key} must be a positive or zero number.`);
        obj[key]=Number(obj[key]);
        const limit=key.includes('experience')?60:100000000;
        if(obj[key]>limit) throw new Error(`Row ${n}: ${key} is out of supported range.`);
      }
      if(kind==='jobs' && obj.salary_min>obj.salary_max) throw new Error(`Row ${n}: salary_min exceeds salary_max.`);
      if(kind==='candidates') {
        if(!/^(true|false|yes|no|1|0)$/i.test(obj.available)) throw new Error(`Row ${n}: available must be true or false.`);
        obj.available=/^(true|yes|1)$/i.test(obj.available);
      }
      return obj;
    });
  }
  function toCSV(rows,headers) {
    const escape=value=>{
      let text=String(value??'');
      if(/^[\s]*[=+\-@]/.test(text)) text="'"+text;
      return '"'+text.replace(/"/g,'""')+'"';
    };
    return [headers.join(','),...rows.map(r=>headers.map(h=>escape(r[h])).join(','))].join('\r\n');
  }
  return {JOB_HEADERS,CANDIDATE_HEADERS,score,rank,parseCSV,importCSV,toCSV};
});
