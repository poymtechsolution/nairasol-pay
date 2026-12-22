import fs from 'fs'; const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
let pass=0,fail=0; const t=(n,c)=>{c?pass++:fail++;console.log((c?'PASS':'FAIL')+' '+n)};
// extract pure functions
const src=html.match(/function quoteMath[\s\S]*?function isQuoteFresh[^\n]*/)[0]; eval(src+';globalThis.quoteMath=quoteMath;globalThis.isQuoteFresh=isQuoteFresh');
t('quote math 25000/1600', Math.abs(quoteMath(25000,1600)-15.625)<1e-9);
t('quote rejects zero', (()=>{try{quoteMath(0,1);return false}catch{return true}})());
t('fresh quote', isQuoteFresh(Date.now()-1000));
t('stale quote', !isQuoteFresh(Date.now()-61000));
for(const e of ['simple/price','market_chart','/coins/${id}','tokens/${mint}/pools','trending_pools','quote-api.jup.ag','getSignaturesForAddress','Data we use and why','Limits — honest','Paid proof']) t('contains '+e, html.includes(e));
t('no api key committed', !/CG-[A-Za-z0-9]{20,}/.test(html));
t('demo present', html.includes('judge demo'));
console.log(`\n${pass} passing, ${fail} failing`); process.exit(fail?1:0);
