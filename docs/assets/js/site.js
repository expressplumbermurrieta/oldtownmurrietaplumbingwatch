(function(){
function init(){var d=document,$=function(i){return d.getElementById(i)};
var vw=$('vw');if(vw){var V={clean:['Clean pipe','Smooth walls, even color, joints that line up and water draining along the bottom.','A pipe in good shape at that spot. If clogs keep coming back, the cause is probably elsewhere, such as a fixture trap or another section.'],roots:['Roots','Light brown or white threads or fibers, often clustered at a joint and sometimes filling part of the pipe.','Roots enter through a gap, so there is a leak or opening at that spot. Cutting them clears the pipe for now. Repair or lining closes the gap.'],crack:['Crack','A dark line along or across the pipe wall, sometimes with a missing piece or visible soil.','Water and soil can enter, and soil that washes in can leave a void around the pipe. A plumber can say whether a spot repair, lining or replacement fits.'],offset:['Offset joint','A step or lip where two pipe sections do not line up, with water flowing over the edge.','Solids can catch on the step and cause repeat clogs. Small offsets may be left alone and monitored, and larger ones may need repair.'],belly:['Belly','A pool of water that stays in a stretch of pipe, sometimes with settled debris in it.','A sag, often from soil that settled under the pipe. Cleaning helps for a while, but the clogs tend to return until the section is repaired.'],grease:['Grease buildup','A white or tan waxy coating, thick in patches, that narrows the pipe.','Often cleanable if the pipe under it is sound. A change in kitchen habits helps keep it from coming back.']};
var fd=$('fd');var sh=function(k){var v=V[k];$('ln').className='lens '+k;$('mb').textContent=v[0];$('vo').innerHTML='<b>'+v[0]+'.</b> On video: '+v[1]+' What it can mean: '+v[2]};
fd.querySelectorAll('button').forEach(function(b){b.onclick=function(){fd.querySelectorAll('button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');sh(b.dataset.k)}});sh('clean')}
var cl=$('cl');if(cl){var F=['cl','vc','cc'];
var calc=function(){var n=parseFloat($('cl').value),v=parseFloat($('vc').value),c=parseFloat($('cc').value);
var o=['a1','a2','a3','a4'];
var bad=function(m){$('big').textContent='Check the numbers';o.forEach(function(i){$(i).textContent='-'});$('vd').textContent=m};
if(isNaN(n)||n<0||n>52||Math.floor(n)!==n){bad('Enter a whole number of clog visits from 0 to 52.');return}
if(isNaN(v)||v<1||v>5000||isNaN(c)||c<1||c>5000){bad('Enter visit and inspection costs from 1 to 5,000 dollars.');return}
var sp=n*v,f1=function(x){return x.toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1})};
$('a1').textContent='$'+sp.toLocaleString('en-US');$('a3').textContent=f1(c/v);
if(n===0){$('a2').textContent='n/a';$('a4').textContent='n/a';$('big').textContent='No repeat clogs yet';$('vd').textContent='With no clog visits in the past year, an inspection is optional. It can still make sense before buying a home or before a repair.';return}
$('a2').textContent=f1(c/sp*100)+'%';$('a4').textContent=f1(12/n);
if(n>=2||c<=sp){$('big').textContent='A camera look is worth considering';$('vd').textContent='Repeat clogs, or an inspection price no higher than what you spent clearing, point to finding the cause. Ask for the recording and the distance to each finding.'}
else{$('big').textContent='Wait and see, or ask about it';$('vd').textContent='One clog may be a one-off. If it returns, a camera look can show whether something in the pipe is causing it.'}};
F.forEach(function(i){$(i).addEventListener('input',calc)});
d.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){var v=b.dataset.p.split(',');F.forEach(function(id,j){$(id).value=v[j]});d.querySelectorAll('[data-p]').forEach(function(x){x.classList.remove('on')});b.classList.add('on');calc()}});calc()}
var cf=$('cf');if(cf){var m=$('msg'),ct=$('cnt');m.addEventListener('input',function(){ct.textContent=m.value.length+' / 800'});
var tp='Question about a guide';d.querySelectorAll('.chips.tp button').forEach(function(b){b.onclick=function(){d.querySelectorAll('.chips.tp button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');tp=b.textContent}});
cf.addEventListener('submit',function(ev){ev.preventDefault();var ok=true,nm=$('nm').value.trim(),em=$('em').value.trim(),ms=m.value.trim();
var s=function(i,t){$(i).textContent=t;if(t)ok=false};
s('e1',nm.length<2?'Please enter your name.':'');s('e2',/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(em)?'':'Please enter a valid email address.');s('e3',ms.length<10?'Please write at least 10 characters.':'');
if(ok){$('who').textContent=nm;$('tpc').textContent=tp;$('sent').classList.add('show');cf.reset();ct.textContent='0 / 800'}})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
