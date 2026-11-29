/* Noneun Creator: Quote of the Day, a small floating button (bottom right) on the home page.
   Everyone sees the same quote on the same day. The card opens whenever the home page loads; "Another quote" steps through the rest.
   Each quote: en, ko (Korean text), by / byKo (who said it), note / noteKo (optional context),
   orig (optional: the Korean original, shown under the English on the English site). */
(function(){
if(window.NC_QUOTES)return;
const Q=[
{en:"Creativity takes courage.",ko:"창의력에는 용기가 필요합니다.",by:"Henri Matisse",byKo:"앙리 마티스"},
{en:"The worst enemy to creativity is self-doubt.",ko:"창의력의 가장 큰 적은 자기 의심입니다.",by:"Sylvia Plath",byKo:"실비아 플라스",note:"The Unabridged Journals of Sylvia Plath",noteKo:"『실비아 플라스의 일기』"},
{en:"An essential aspect of creativity is not being afraid to fail.",ko:"창의력의 핵심은 실패를 두려워하지 않는 것입니다.",by:"Edwin Land",byKo:"에드윈 랜드"},
{en:"You can’t use up creativity. The more you use, the more you have.",ko:"창의력은 다 써 버릴 수 없습니다. 쓸수록 더 많아집니다.",by:"Maya Angelou",byKo:"마야 안젤루"},
{en:"Imagination is the beginning of creation. You imagine what you desire, you will what you imagine, and at last, you create what you will.",ko:"상상은 창조의 시작입니다. 바라는 것을 상상하고, 상상한 것을 마음먹고, 마침내 마음먹은 것을 만들어 냅니다.",by:"George Bernard Shaw",byKo:"조지 버나드 쇼"},
{en:"Aging is not ‘lost youth’ but a new stage of opportunity and strength.",ko:"나이 듦은 ‘잃어버린 젊음’이 아니라 기회와 힘이 있는 새로운 단계입니다.",by:"Betty Friedan",byKo:"베티 프리단"},
{en:"There is no old age. There is, as there always was, just you.",ko:"노년이란 없습니다. 언제나 그랬듯, 그저 당신이 있을 뿐입니다.",by:"Carol Grace",byKo:"캐럴 그레이스"},
{en:"Aging is a synonym for living.",ko:"나이 든다는 것은 살아간다는 말과 같습니다.",by:"Horace Deets",byKo:"호레이스 디츠"},
{en:"Youth is the gift of nature, but age is a work of art.",ko:"젊음은 자연의 선물이지만, 나이는 하나의 예술 작품입니다.",by:"Stanisław Jerzy Lec",byKo:"스타니스와프 예지 레츠"},
{en:"The great thing about getting older is that you don’t lose all the other ages you’ve been.",ko:"나이 드는 것의 멋진 점은 지나온 모든 나이를 잃지 않는다는 것입니다.",by:"Madeleine L’Engle",byKo:"매들렌 렝글"},
{en:"How old would you be if you didn’t know how old you was?",ko:"내가 몇 살인지 모른다면, 나는 몇 살일까요?",by:"Satchel Paige",byKo:"사첼 페이지"},
{en:"It takes a long time to become young.",ko:"젊어지는 데에는 오랜 시간이 걸립니다.",by:"Pablo Picasso",byKo:"파블로 피카소"},
{en:"Youth is not a time of life; it is a state of mind.",ko:"청춘은 인생의 어느 시기가 아니라 마음의 상태입니다.",by:"Samuel Ullman",byKo:"사무엘 울만"},
{en:"Wrinkles should merely indicate where smiles have been.",ko:"주름은 그저 미소가 머물렀던 자리를 알려 줄 뿐입니다.",by:"Mark Twain",byKo:"마크 트웨인"},
{en:"There is a fountain of youth: it is your mind, your talents, the creativity you bring to your life and the lives of people you love.",ko:"젊음의 샘은 분명히 있습니다. 바로 당신의 마음, 당신의 재능, 그리고 당신의 삶과 사랑하는 사람들의 삶에 불어넣는 창의력입니다.",by:"Sophia Loren",byKo:"소피아 로렌"},
{en:"Life is what we make it, always has been, always will be.",ko:"삶은 우리가 만들어 가는 것입니다. 늘 그래 왔고, 앞으로도 그럴 것입니다.",by:"Grandma Moses",byKo:"모지스 할머니",note:"She started painting in her late 70s.",noteKo:"70대 후반에 처음 그림을 시작했습니다."},
{en:"Imagination is more important than knowledge.",ko:"상상력은 지식보다 중요합니다.",by:"Albert Einstein",byKo:"알베르트 아인슈타인"},
{en:"To practice any art, no matter how well or badly, is a way to make your soul grow. So do it.",ko:"잘하든 못하든, 어떤 예술이든 해 본다는 것은 영혼을 자라게 하는 일입니다. 그러니 해 보세요.",by:"Kurt Vonnegut",byKo:"커트 보니것"},
{en:"The desire to create is one of the deepest yearnings of the human soul.",ko:"무언가를 만들고 싶은 마음은 인간의 영혼이 품은 가장 깊은 갈망 중 하나입니다.",by:"Dieter F. Uchtdorf",byKo:"디터 F. 우흐트도르프"},
{en:"If there’s a book that you want to read, but it hasn’t been written yet, then you must write it.",ko:"읽고 싶은 책이 아직 세상에 없다면, 당신이 직접 써야 합니다.",by:"Toni Morrison",byKo:"토니 모리슨"},
{en:"Don’t think about making art, just get it done.",ko:"예술을 만들 생각만 하지 말고, 그냥 해 보세요.",by:"Andy Warhol",byKo:"앤디 워홀"},
{en:"We don’t make mistakes, just happy little accidents.",ko:"우리는 실수하지 않아요. 그저 행복한 작은 우연이 있을 뿐이죠.",by:"Bob Ross",byKo:"밥 로스"},
{en:"Have no fear of perfection — you’ll never reach it.",ko:"완벽을 두려워하지 마세요. 어차피 닿을 수 없으니까요.",by:"Salvador Dalí",byKo:"살바도르 달리"},
{en:"You must do the thing you think you cannot do.",ko:"할 수 없다고 생각하는 바로 그 일을 해야 합니다.",by:"Eleanor Roosevelt",byKo:"엘리너 루스벨트"},
{en:"What would life be if we had no courage to attempt anything?",ko:"무언가를 시도할 용기가 없다면, 삶은 어떤 모습일까요?",by:"Vincent van Gogh",byKo:"빈센트 반 고흐"},
{en:"I’m not afraid of storms, for I’m learning how to sail my ship.",ko:"저는 폭풍이 두렵지 않아요. 제 배를 모는 법을 배우고 있으니까요.",by:"Louisa May Alcott",byKo:"루이자 메이 올컷",note:"Little Women",noteKo:"『작은 아씨들』"},
{en:"Speak your mind even if your voice shakes.",ko:"목소리가 떨리더라도 하고 싶은 말을 하세요.",by:"Maggie Kuhn",byKo:"매기 쿤",note:"Founder of the Gray Panthers",noteKo:"노인 인권 단체 ‘그레이 팬서스’ 창립자"},
{en:"You can’t wait for inspiration. You have to go after it with a club.",ko:"영감을 가만히 기다릴 수는 없습니다. 몽둥이를 들고 쫓아가야 합니다.",by:"Jack London",byKo:"잭 런던"},
{en:"Great things are not done by impulse, but by a series of small things brought together.",ko:"위대한 일은 충동으로 이루어지지 않습니다. 작은 일들이 차곡차곡 모여 이루어집니다.",by:"Vincent van Gogh",byKo:"빈센트 반 고흐"},
{en:"A journey of a thousand miles begins with a single step.",ko:"천 리 길도 한 걸음부터.",by:"Lao Tzu",byKo:"노자",orig:"천 리 길도 한 걸음부터"},
{en:"Because I think I’m making progress.",ko:"아직도 실력이 늘고 있는 것 같거든요.",by:"Pablo Casals",byKo:"파블로 카잘스",note:"At 93, when asked why he still practiced cello every day",noteKo:"93세에 왜 아직도 매일 첼로를 연습하느냐는 질문을 받고"},
{en:"The only way to do great work is to love what you do.",ko:"위대한 일을 하는 유일한 방법은 자신이 하는 일을 사랑하는 것입니다.",by:"Steve Jobs",byKo:"스티브 잡스"},
{en:"Is it not a pleasure to learn and to practice what you have learned?",ko:"배우고 때때로 익히면 또한 기쁘지 아니한가.",by:"Confucius",byKo:"공자",note:"The Analects",noteKo:"『논어』",orig:"배우고 때때로 익히면 또한 기쁘지 아니한가"},
{en:"Great talents mature late.",ko:"대기만성(大器晚成), 큰 그릇은 늦게 완성됩니다.",by:"Lao Tzu",byKo:"노자",note:"Tao Te Ching",noteKo:"『도덕경』",orig:"대기만성 (大器晚成)"},
{en:"An old horse knows the way.",ko:"노마지지(老馬之智), 늙은 말은 길을 압니다.",by:"Han Feizi",byKo:"한비자",orig:"노마지지 (老馬之智)"},
{en:"When you think it’s too late is the earliest time to start.",ko:"가장 늦었다고 생각할 때가 가장 빠를 때다.",by:"Korean proverb",byKo:"한국 속담",orig:"가장 늦었다고 생각할 때가 가장 빠를 때다"},
{en:"Aging can be fun if you lay back and enjoy it.",ko:"느긋하게 즐기기만 하면, 나이 드는 것도 재미있을 수 있습니다.",by:"Clint Eastwood",byKo:"클린트 이스트우드"},
{en:"Grow old along with me! The best is yet to be.",ko:"나와 함께 늙어 갑시다! 가장 좋은 날은 아직 오지 않았으니.",by:"Robert Browning",byKo:"로버트 브라우닝"},
{en:"In youth we learn; in age we understand.",ko:"젊어서는 배우고, 나이 들어서는 이해합니다.",by:"Marie von Ebner-Eschenbach",byKo:"마리 폰 에브너에셴바흐"},
{en:"The years teach much which the days never know.",ko:"세월은 하루하루가 결코 알지 못하는 많은 것을 가르쳐 줍니다.",by:"Ralph Waldo Emerson",byKo:"랠프 월도 에머슨"},
{en:"Nobody grows old merely by living a number of years. We grow old by deserting our ideals.",ko:"오래 살았다는 이유만으로 늙는 사람은 없습니다. 우리는 이상을 버릴 때 늙습니다.",by:"Samuel Ullman",byKo:"사무엘 울만"},
{en:"To me, old age is always fifteen years older than I am.",ko:"제게 노년이란 언제나 지금의 저보다 열다섯 살 많은 나이입니다.",by:"Bernard Baruch",byKo:"버나드 바루크"},
{en:"With mirth and laughter let old wrinkles come.",ko:"즐거움과 웃음 속에서 주름이여, 오너라.",by:"William Shakespeare",byKo:"윌리엄 셰익스피어"},
{en:"Gray hair is a crown of splendor.",ko:"백발은 영화로운 면류관입니다.",by:"Proverbs 16:31",byKo:"잠언 16장 31절"},
{en:"To keep the heart unwrinkled, to be hopeful, kindly, cheerful, reverent — that is to triumph over old age.",ko:"마음에 주름이 지지 않게 하고, 희망차고 다정하며 명랑하고 경건하게 사는 것. 그것이 노년을 이기는 길입니다.",by:"Thomas Bailey Aldrich",byKo:"토머스 베일리 올드리치"},
{en:"I’m not young enough to know everything.",ko:"저는 모든 걸 다 알 만큼 젊지 않답니다.",by:"J.M. Barrie",byKo:"J. M. 배리"},
{en:"Old age is not so bad when you consider the alternative.",ko:"그 반대를 생각해 보면, 나이 드는 것도 그리 나쁘지 않습니다.",by:"Maurice Chevalier",byKo:"모리스 슈발리에"},
{en:"Old age is an excellent time for outrage.",ko:"노년은 불의에 맞서 목소리를 내기 좋은 때입니다.",by:"Maggie Kuhn",byKo:"매기 쿤"},
{en:"There is no greater agony than bearing an untold story inside you.",ko:"털어놓지 못한 이야기를 마음속에 품고 사는 것보다 더 큰 고통은 없습니다.",by:"Maya Angelou",byKo:"마야 안젤루"},
{en:"Fill your paper with the breathings of your heart.",ko:"마음의 숨결로 종이를 채우세요.",by:"William Wordsworth",byKo:"윌리엄 워즈워스"},
{en:"If you hear a voice within you say “you cannot paint,” then by all means paint, and that voice will be silenced.",ko:"마음속에서 “너는 그림을 못 그려”라는 목소리가 들린다면, 꼭 그림을 그리세요. 그러면 그 목소리는 잠잠해질 것입니다.",by:"Vincent van Gogh",byKo:"빈센트 반 고흐"},
{en:"Art enables us to find ourselves and lose ourselves at the same time.",ko:"예술은 우리가 자신을 찾는 동시에 자신을 잊게 해 줍니다.",by:"Thomas Merton",byKo:"토머스 머튼"},
{en:"Creativity is allowing yourself to make mistakes. Art is knowing which ones to keep.",ko:"창의력은 스스로에게 실수를 허락하는 것이고, 예술은 어떤 실수를 남길지 아는 것입니다.",by:"Scott Adams",byKo:"스콧 애덤스"},
{en:"Everyone has talent. What’s rare is the courage to follow it to the dark place where it leads.",ko:"누구에게나 재능은 있습니다. 드문 것은 그 재능이 이끄는 낯선 곳까지 따라가는 용기입니다.",by:"Erica Jong",byKo:"에리카 종"},
{en:"Begin anywhere.",ko:"어디서든 시작하세요.",by:"John Cage",byKo:"존 케이지"},
{en:"Curiosity is one of the permanent and certain characteristics of a vigorous mind.",ko:"호기심은 활기찬 정신이 지닌 변함없고 확실한 특징 중 하나입니다.",by:"Samuel Johnson",byKo:"새뮤얼 존슨"},
{en:"The best way to predict the future is to invent it.",ko:"미래를 예측하는 가장 좋은 방법은 미래를 직접 만드는 것입니다.",by:"Alan Kay",byKo:"앨런 케이"},
{en:"Technology is best when it brings people together.",ko:"기술은 사람들을 하나로 이어 줄 때 가장 빛납니다.",by:"Matt Mullenweg",byKo:"맷 멀런웨그"},
{en:"One must still have chaos in oneself to be able to give birth to a dancing star.",ko:"춤추는 별을 낳으려면, 자기 안에 아직 혼돈을 품고 있어야 합니다.",by:"Friedrich Nietzsche",byKo:"프리드리히 니체"},
{en:"Do what you can, with what you have, where you are.",ko:"지금 있는 곳에서, 가진 것으로, 할 수 있는 일을 하세요.",by:"Theodore Roosevelt",byKo:"시어도어 루스벨트"},
{en:"Let us never know what old age is. Let us know the happiness time brings, not count the years.",ko:"노년이 무엇인지 모르고 삽시다. 햇수를 세지 말고, 세월이 가져다주는 행복을 누립시다.",by:"Ausonius",byKo:"아우소니우스"},
{en:"Anyone who keeps the ability to see beauty never grows old.",ko:"아름다움을 볼 줄 아는 사람은 결코 늙지 않습니다.",by:"Franz Kafka",byKo:"프란츠 카프카",att:1},
/* added */
{en:"It is never too late to be what you might have been.",ko:"되고 싶었던 사람이 되기에 너무 늦은 때란 없습니다.",by:"George Eliot",byKo:"조지 엘리엇",att:1},
{en:"We don’t stop playing because we grow old; we grow old because we stop playing.",ko:"늙어서 놀지 않게 되는 것이 아니라, 놀지 않기 때문에 늙는 것입니다.",by:"George Bernard Shaw",byKo:"조지 버나드 쇼",att:1},
{en:"I am still learning.",ko:"나는 아직도 배우고 있다.",by:"Michelangelo",byKo:"미켈란젤로",att:1,note:"Said to be his motto in his late 80s: “Ancora imparo.”",noteKo:"80대 후반의 좌우명으로 전해지는 말: “Ancora imparo.”"},
{en:"Every child is an artist. The problem is how to remain an artist once we grow up.",ko:"모든 아이는 예술가입니다. 문제는 어른이 되어서도 예술가로 남는 것입니다.",by:"Pablo Picasso",byKo:"파블로 피카소"},
{en:"The purpose of art is washing the dust of daily life off our souls.",ko:"예술의 목적은 우리 영혼에 쌓인 일상의 먼지를 씻어 내는 것입니다.",by:"Pablo Picasso",byKo:"파블로 피카소",att:1},
{en:"The creative adult is the child who survived.",ko:"창의적인 어른이란, 마음속 아이가 살아남은 사람입니다.",by:"Ursula K. Le Guin",byKo:"어슐러 K. 르 귄",att:1},
{en:"For age is opportunity no less than youth itself, though in another dress.",ko:"나이 듦도 젊음 못지않은 기회입니다. 다만 다른 옷을 입었을 뿐이지요.",by:"Henry Wadsworth Longfellow",byKo:"헨리 워즈워스 롱펠로"},
{en:"A man is not old until regrets take the place of dreams.",ko:"후회가 꿈의 자리를 차지하기 전까지, 사람은 늙지 않습니다.",by:"John Barrymore",byKo:"존 배리모어"},
{en:"Live as if you were to die tomorrow. Learn as if you were to live forever.",ko:"내일 떠날 것처럼 살고, 영원히 살 것처럼 배우세요.",by:"Mahatma Gandhi",byKo:"마하트마 간디",att:1},
{en:"Well begun is half done.",ko:"시작이 반이다.",by:"Korean proverb",byKo:"한국 속담",orig:"시작이 반이다"},
{en:"Gather specks of dust and you make a mountain.",ko:"티끌 모아 태산.",by:"Korean proverb",byKo:"한국 속담",note:"Small efforts add up to something great.",noteKo:"작은 노력이 모이면 큰일을 이룹니다.",orig:"티끌 모아 태산"},
{en:"Even a sheet of paper is lighter when two people lift it.",ko:"백지장도 맞들면 낫다.",by:"Korean proverb",byKo:"한국 속담",note:"Everything is easier together.",noteKo:"무슨 일이든 함께하면 쉬워집니다.",orig:"백지장도 맞들면 낫다"}
];
window.NC_QUOTES=Q;


const SITE=window.SITE||{},EN=(SITE.lang||document.documentElement.lang)==='en';
const T=(ko,en)=>EN?en:ko;

/* Fixed shuffle so neighbouring days don't share an author, the same for every visitor. */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const order=Q.map((_,i)=>i),r=rng(20261129);
for(let i=order.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
const now=new Date();
const day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/864e5);
const today=((day%order.length)+order.length)%order.length;
let pos=today;

const quoteIc='<i class="qd-mark" aria-hidden="true">\u201C</i>';
const w=document.createElement('div');
w.className='qd';w.hidden=true;
w.innerHTML=`
<div class="qd-panel" id="qd-panel" role="dialog" aria-labelledby="qd-label" hidden>
 <div class="qd-top"><div><b class="qd-label" id="qd-label"></b><span class="qd-date" id="qd-date"></span></div>
  <button class="qd-x" type="button" id="qd-close" aria-label="${T('닫기','Close')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
 <figure class="qd-quote" aria-live="polite">
  <blockquote id="qd-text"></blockquote>
  <p class="qd-orig" id="qd-orig" lang="ko" hidden></p>
  <figcaption><span id="qd-by"></span><span class="qd-note" id="qd-note" hidden></span></figcaption>
 </figure>
 <div class="qd-actions">
  <button class="btn btn-primary btn-sm" type="button" id="qd-next">${T('다른 명언','Another quote')}</button>
  <button class="btn btn-ghost btn-sm" type="button" id="qd-share"><span id="qd-share-label">${T('공유','Share')}</span></button>
 </div>
 <button class="qd-today" type="button" id="qd-today" hidden>${T('오늘의 명언으로 돌아가기','Back to today’s quote')}</button>
</div>
<button class="qd-fab" type="button" id="qd-fab" aria-expanded="false" aria-controls="qd-panel">${quoteIc}<span>${T('오늘의 명언','Today’s quote')}</span></button>`;
document.body.appendChild(w);
const $=s=>w.querySelector(s),panel=$('#qd-panel'),fab=$('#qd-fab');

$('#qd-date').textContent=now.toLocaleDateString(EN?'en-US':'ko-KR',{month:'long',day:'numeric'});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const text=q=>T(q.ko,q.en);
const who=q=>{const n=T(q.byKo,q.by);return q.att?T(n+' (전해지는 말)','Attributed to '+n):n};
function paint(){
 const q=Q[order[pos]];
 $('#qd-text').textContent=text(q);
 $('#qd-by').textContent=who(q);
 const note=T(q.noteKo,q.note)||'';$('#qd-note').textContent=note;$('#qd-note').hidden=!note;
 const orig=EN&&q.orig?q.orig:'';$('#qd-orig').textContent=orig;$('#qd-orig').hidden=!orig;
 $('#qd-today').hidden=pos===today;
 $('#qd-label').textContent=pos===today?T('오늘의 명언','Quote of the day'):T('또 다른 명언','Another quote');
}
function swap(next){
 const fig=$('.qd-quote');
 if(reduce){pos=next;paint();return}
 fig.classList.add('is-out');setTimeout(()=>{pos=next;paint();fig.classList.remove('is-out')},160);
}
function open(focus){panel.hidden=false;fab.setAttribute('aria-expanded','true');w.classList.add('is-open');if(focus)$('#qd-close').focus()}
function close(refocus){if(panel.hidden)return;panel.hidden=true;fab.setAttribute('aria-expanded','false');w.classList.remove('is-open');if(refocus)fab.focus()}
fab.addEventListener('click',()=>panel.hidden?open(true):close(false));
$('#qd-close').addEventListener('click',()=>close(true));
$('#qd-next').addEventListener('click',()=>swap((pos+1)%order.length));
$('#qd-today').addEventListener('click',()=>swap(today));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)close(true)});
document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!w.contains(e.target))close(false)});

const shareLbl=$('#qd-share-label');
$('#qd-share').addEventListener('click',async()=>{
 const q=Q[order[pos]],t=`“${text(q)}” — ${who(q)}`,url=location.origin+location.pathname;
 if(navigator.share){try{await navigator.share({title:T('노는창작자 오늘의 명언','Noneun Creator · Quote of the day'),text:t,url});return}catch(e){if(e&&e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(t+'\n'+url);shareLbl.textContent=T('복사했어요','Copied');setTimeout(()=>{shareLbl.textContent=T('공유','Share')},2000)}catch(e){}
});

/* Show on the home page only; the card opens every time the home page loads. */
function onRoute(page){
 const home=page==='home';
 w.hidden=!home;
 if(home)open(false);else close(false);
}
document.addEventListener('nc:route',e=>onRoute(e.detail&&e.detail.page));
if(window.NC&&window.NC.last)onRoute(window.NC.last.page);
paint();
})();
