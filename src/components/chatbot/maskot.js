/* ---------- Maskot: B(pose, viewBox) -> string SVG. Pose: hi, think, wave, fly, party ---------- */
function wing(s){var o='',A=[38,62,86,110,132],S=[.95,1,.9,.85,.7],C=[.45,.42,.38],K=[55,85,112],i;
for(i=0;i<5;i++)o+='<use href="#bf" transform="rotate('+s*A[i]+') scale('+S[i]+')" fill="'+(i%2?'#590E16':'#7A1F28')+'" stroke="#EADBC4" stroke-width="2.5" stroke-linejoin="round"/>';
for(i=0;i<3;i++)o+='<use href="#bf" transform="rotate('+s*K[i]+') scale('+C[i]+')" fill="#9E3340"/>';return o}
var TAIL='<g class="tl"><path d="M330 400C270 420 228 470 212 525C262 508 302 482 337 440Z" fill="#7A1F28"/><path d="M330 412C288 432 252 466 238 504C274 490 306 466 333 436Z" fill="#D9772B"/></g>'+
'<g class="tl t2"><path d="M350 400C410 420 452 470 468 525C418 508 378 482 343 440Z" fill="#7A1F28"/><path d="M350 412C392 432 428 466 442 504C406 490 374 466 347 436Z" fill="#D9772B"/></g>'+
'<g class="tl t3"><path d="M340 392C308 440 316 495 340 548C364 495 372 440 340 392Z" fill="#590E16"/><path d="M340 418C324 450 327 488 340 522C353 488 356 450 340 418Z" fill="#D9772B"/><path d="M340 456C333 476 335 496 340 510C345 496 347 476 340 456Z" fill="#F2A541"/></g>';
var CF='<g class="cf">',cx=[150,215,280,400,465,530,110,570],cc=['#F2A541','#D9772B','#E6A0A0','#9E3340'];
cx.forEach(function(x,i){CF+='<rect class="cp" x="'+x+'" y="'+(90+(i%3)*40)+'" width="12" height="12" rx="2" fill="'+cc[i%4]+'" style="animation-delay:-'+(i*.2)+'s"/>'});CF+='</g>';
var BODY='<ellipse cx="340" cy="398" rx="80" ry="70" fill="#590E16"/><ellipse cx="340" cy="410" rx="50" ry="54" fill="#EADBC4"/>'+
'<ellipse cx="308" cy="466" rx="21" ry="9" fill="#D9772B"/><ellipse cx="372" cy="466" rx="21" ry="9" fill="#D9772B"/>'+
'<path class="fl f2" d="M312 182C284 155 280 115 262 90C302 104 326 140 332 182Z" fill="#D9772B"/><path class="fl f3" d="M368 182C396 155 400 115 418 90C378 104 354 140 348 182Z" fill="#D9772B"/>'+
'<g class="fl"><path d="M340 182C316 140 334 100 345 58C368 104 374 145 350 182Z" fill="#D9772B"/><path d="M341 176C328 146 340 118 346 92C358 122 360 150 348 176Z" fill="#F2A541"/></g>'+
'<ellipse cx="340" cy="262" rx="108" ry="98" fill="#590E16"/><ellipse cx="300" cy="212" rx="44" ry="20" fill="#7A1F28" transform="rotate(-18 300 212)"/>'+
'<path d="M340 250C300 214 236 234 241 285C246 330 300 346 340 336C380 346 434 330 439 285C444 234 380 214 340 250Z" fill="#EADBC4"/>'+
'<ellipse cx="266" cy="308" rx="15" ry="9" fill="#E6A0A0" opacity=".85"/><ellipse cx="414" cy="308" rx="15" ry="9" fill="#E6A0A0" opacity=".85"/>'+
'<g class="eo"><g class="bk"><ellipse cx="298" cy="280" rx="21" ry="25" fill="#3A0A10"/><ellipse cx="382" cy="280" rx="21" ry="25" fill="#3A0A10"/><g class="pu"><ellipse cx="298" cy="283" rx="14" ry="16" fill="#590E16"/><ellipse cx="382" cy="283" rx="14" ry="16" fill="#590E16"/><circle cx="306" cy="270" r="8" fill="#fff"/><circle cx="390" cy="270" r="8" fill="#fff"/></g></g><path d="M278 252Q298 240 318 250M362 250Q382 240 402 252" fill="none" stroke="#590E16" stroke-width="4" stroke-linecap="round"/></g>'+
'<g class="eh"><path d="M278 288Q298 258 318 288M362 288Q382 258 402 288" fill="none" stroke="#3A0A10" stroke-width="7" stroke-linecap="round"/></g>'+
'<path d="M326 298Q340 290 354 298Q350 318 340 322Q330 318 326 298Z" fill="#D9772B"/>'+
'<path d="M340 380L358 390V410L340 420L322 410V390Z" fill="#590E16"/><path d="M331 408V396L348 402V410" fill="none" stroke="#EADBC4" stroke-width="4.5"/>'+
'<g class="td"><circle class="dt" cx="446" cy="190" r="6" fill="#D9772B"/><circle class="dt d2" cx="466" cy="160" r="9" fill="#D9772B"/><circle class="dt d3" cx="492" cy="122" r="13" fill="#F2A541"/></g>'+CF+
'<g class="sl"><path class="ln" d="M215 430V500M265 450V530M415 450V530M465 430V500" stroke="#D9772B" stroke-width="6" stroke-linecap="round" fill="none"/></g>';
export default function B(m,vb){return '<svg class="bara m-'+m+'" viewBox="'+(vb||'70 40 540 520')+'" aria-hidden="true"><g class="bd">'+TAIL+
'<g transform="translate(285,342)"><g class="wl">'+wing(-1)+'</g></g><g transform="translate(395,342)"><g class="wr">'+wing(1)+'</g></g>'+BODY+'</g></svg>'}
export const HEAD='230 50 220 300';
