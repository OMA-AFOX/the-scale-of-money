const $=id=>document.getElementById(id),usd=n=>'$'+n.toLocaleString('en-US'),pretty=n=>n>=1e12?(n/1e12).toFixed(2)+' trillion':n>=1e9?(n/1e9).toFixed(2)+' billion':n>=1e6?(n/1e6).toFixed(2)+' million':n.toLocaleString('en-US',{maximumFractionDigits:2})
$('app').innerHTML=`<section class="row"><h2 id="amount" class="metric"></h2><small id="legend"></small></section><section><canvas width="1500" height="495" id="art" aria-label="Value shown as one thousand equal tiles"></canvas></section>
<input aria-label="Powers of ten" type="range" id="power" min="0" max="12" step=".001" value="8.8"><div class="row" id="quick"></div><section class="tray"><label>Amount in dollars<input id="money" type="number" min="1" max="1000000000000"></label><label>Annual pay ($)<input type="number" id="salary" min="1" value="75000"></label><label>Daily spend ($)<input type="number" id="spend" min="1" value="1000"></label></section>
<section class="row" id="times"></section><section><p>Each tile changes value as you zoom. Times assume constant pay or spending, ignoring tax, interest and inflation.</p></section>`
for(let [n,k] of [[1,'$1'],[1e3,'$1K'],[1e6,'$1M'],[1e9,'$1B'],[1e12,'$1T']]){let b=document.createElement('button');b.textContent=k;b.onclick=()=>set(n);$('quick').append(b)}
function time(seconds){for(let [v,k] of [[31557600,'years'],[86400,'days'],[3600,'hours'],[60,'minutes'],[1,'seconds']])if(seconds>=v||v===1)return pretty(seconds/v)+' '+k}
let value=1
function set(n){value=Math.min(1e12,Math.max(1,Math.round(n)));$('money').value=value;$('power').value=Math.log10(value);render()}
function render(){
 const n=value,u=10**Math.max(0,Math.ceil(Math.log10(n/1000))),c=$('art').getContext('2d')
 $('amount').textContent=usd(n);$('legend').textContent='Each tile = '+usd(u)
 c.fillStyle='#103930';c.fillRect(0,0,1500,495)
 for(let i=0;i<1000;i++){
  const x=34+i%50*28.8,y=440-Math.floor(i/50)*21.5
  c.fillStyle='#275045';c.fillRect(x,y,24,17);c.fillStyle=i%50<25?'#adf9a3':'#70d9a6';c.fillRect(x,y,24*Math.min(1,Math.max(0,n/u-i)),17)
 }
 $('times').innerHTML=[['To earn',n/Math.max(1,+$('salary').value)*31557600],['To spend',n/Math.max(1,+$('spend').value)*86400],['To count at $1/sec',n]].map(([t,v])=>'<div><small>'+t+'</small><h2 style="font-size:24px">'+time(v)+'</h2></div>').join('')
}
$('money').onchange=()=>set(+$('money').value);$('power').oninput=e=>set(10**+e.target.value);$('salary').oninput=$('spend').oninput=render;set(631000000)
