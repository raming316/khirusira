/* 리라티온(Rirathion) 번역기 — 사전 + 문법 조립기 (2026-12-18)
   사전과 규칙은 키루시라\언어체계_초안.md · 원고\01_언어.md 에서 옮겼다. 사전에 없는 낱말은 그대로 두고 표시한다.
   window.RT = { toRi(text), toKo(text), reading(roma), romanize(hangul), LEX, VERBS }                     */
(function(){
'use strict';

/* ── 1. 사전 ──  [한국어 표제(여럿은 |), 로마자, 갈래, 풀이] */
var N=[ // 이름씨
 ['별','rira','자연',''],['해|태양','ryana','자연','날을 셀 때도 쓴다'],['달','hurin','자연',''],['하늘','aran','자연',''],
 ['땅','tore','자연',''],['산','khirom','자연',''],['물','surin','자연',''],['불','phira','자연',''],['바람|산들바람','haya','자연',''],
 ['폭풍','höyö','자연','haya 의 어두운 짝말'],['바다','nuru','자연',''],['숲','sirum','자연',''],['강','murin','자연',''],
 ['눈|雪','thumi','자연','하늘에서 내리는 눈'],['꽃','mirya','자연',''],['씨앗|씨','phani','자연',''],['안개','muyö','자연',''],
 ['꼭대기','khan','자연',''],['소리','thion','자연',''],['글','khin','자연',''],
 ['나|저','aron','사람',''],['우리|저희','aronin','사람','aron + in'],['너|당신|그대','tharon','사람',''],['너희|당신들','tharonin','사람',''],
 ['그|그 사람|그녀|그이','haron','사람',''],['그들|그 사람들','haronin','사람',''],['사람','khiran','사람',''],['왕|여왕|임금','toran','사람','남녀 구별이 없다'],
 ['기사','kharothan','사람',''],['영웅','sirakhan','사람','노래의 꼭대기에 오른 사람'],
 ['노래','sira','사물',''],['맹세','phiyo','사물',''],['길','yorin','사물',''],['칼|검','thakan','사물',''],['심장','horo','사물',''],
 ['꿈','nimu','사물',''],['악몽','rönyönimu','사물','어두운 꿈'],['영원','næru','사물','옛말 · 잠든 글자 æ'],['마법','hæthion','사물','「깨어난 소리」'],
 ['신전','sirathon','사물','「노래의 성」'],['술','khiyal','사물','에일 · 포도주를 다 가리킨다'],['빵','phanya','사물',''],['동전|돈','thal','사물',''],
 ['금화','ryanthal','사물','해 동전'],['은화','hurinthal','사물','달 동전'],['동화','torethal','사물','땅 동전'],
 ['떨어진 별|별의 추락|추락','rithuru','사물','위키의 말. 채팅에서는 「떨어진 별」'],['소리 없는 것|괴물','muthion','사물','mu + thion'],
 ['새벽','riyora','때','별이 간다'],['아침','ryamio','때','해가 온다'],['한낮|낮|정오','ryakhan','때','해의 꼭대기'],['저녁','ryayora','때','해가 간다'],
 ['밤','rimio','때','별이 온다'],['한밤|자정','rikhan','때','별의 꼭대기'],
 ['1월|눈의 달','thumihul','달',''],['2월|녹는 달','yuruhul','달',''],['3월|씨앗의 달','phanihul','달',''],['4월|꽃의 달','miryahul','달',''],
 ['5월|푸른 달','thanahul','달',''],['6월|해의 달','ryanahul','달',''],['7월|불의 달','phirahul','달',''],['8월|거두는 달','hoyahul','달',''],
 ['9월|술의 달','khiyalhul','달',''],['10월|바람의 달','hayahul','달',''],['11월|안개의 달','muyöhul','달',''],['12월|별의 달','rirahul','달',''],
 ['이|이것','yon','꼴','가리키는 말'],['마침내','hiyon','꼴',''],['다시','yara','꼴','yara mio = 돌아오다'],
 ['예|응|네','ia','대답',''],['아니|아니요|아니오','mu','대답','동사 앞에서는 부정'],
 ['고마워|고맙습니다|감사합니다|감사','hina','인사','공손하게는 Hinaren'],['미안해|미안합니다|죄송합니다','sumu','인사','공손하게는 Sumuren'],
 ['안녕|안녕하세요|밝아라','ranya','인사','만날 때. 공손하게는 Ranyaren'],['건배','riraki','인사','「별에게!」'],['맹세코','phiyo','인사','짧은 맹세'],
 // 날마다 쓰는 말 (2026-12-18)
 ['누구','khano','일상',''],
 ['무엇|뭐','honi','일상',''],
 ['어디','töri','일상',''],
 ['언제','hunyö','일상',''],
 ['왜','nöhu','일상',''],
 ['어떻게','sömi','일상',''],
 ['얼마|얼마나','ryunse','일상','열 + 물음 끝'],
 ['그것|그','hon','일상','yon(이) 과 짝'],
 ['저것|저','yun','일상',''],
 ['여기|이곳','yonti','일상','yon + ti'],
 ['거기|그곳','honti','일상','hon + ti'],
 ['저기|저곳','yunti','일상','yun + ti'],
 ['오늘','yonryana','일상','이 해(날)'],
 ['내일','nayo','일상',''],
 ['어제','yölyu','일상',''],
 ['지금','hiya','일상',''],
 ['나중|뒤|다음','könyu','일상',''],
 ['늘|항상|언제나','khalyo','꼴',''],
 ['해(年)|년|한 해','ryanin','일상','해들, 곧 한 해'],
 ['아직','mönu','꼴',''],
 ['매우|아주|너무','khamo','꼴',''],
 ['조금|좀','thomi','꼴','thomo(작다) 에서'],
 ['모두|다|전부|모든','khalin','꼴',''],
 ['같이|함께','hin','꼴','토씨 -hi 에서'],
 ['그럼|그러면','hona','꼴','hon + a'],
 ['그러나|하지만|그런데','murö','꼴','mu + rö'],
 ['안|속','nin','일상',''],
 ['밖','hyun','일상',''],
 ['친구|동무|벗','hamyo','일상',''],
 ['어머니|엄마','amya','일상',''],
 ['아버지|아빠','apha','일상',''],
 ['아이|아기|어린이','ryomi','일상',''],
 ['손님','mioran','일상','오는 이'],
 ['주인','khuran','일상',''],
 ['적|원수','thakaran','일상','싸우는 이'],
 ['남자|사내','haryo','일상',''],
 ['여자|여인','hanya','일상',''],
 ['이름','ryon','일상',''],
 ['말|낱말|언어','thiora','일상','말하다로도 쓴다'],
 ['집','hölum','일상',''],
 ['문','khön','일상',''],
 ['마을','hanto','일상',''],
 ['성|도시','thon','일상','땅 이름 꼬리 -thon'],
 ['나라','ran','일상','땅 이름 꼬리 -ran'],
 ['배|배(舟)','sulyu','일상',''],
 ['말(馬)','poya','일상',''],
 ['밥|음식|먹을 것|끼니','khumun','일상','먹다 + n'],
 ['일|일거리|일감','phalo','일상',''],
 ['눈(目)|눈동자','niyan','일상','보는 것'],
 ['손','thami','일상',''],
 ['발','pono','일상',''],
 ['머리','khanyo','일상','khan(꼭대기) 에서'],
 ['피','hurum','일상',''],
 ['상처','chiran','일상','찌른 것'],
 ['약','somi','일상',''],
 ['등불|등|불빛|횃불','phirin','일상','작은 불'],
 ['활','hayakan','일상','바람 칼'],
 ['창(槍)','chirakan','일상','찌르는 칼'],
 ['방패','thoyakan','일상','지키는 칼'],
 ['책|두루마리|기록','khinam','일상','글 뭉치'],
 ['편지','yorakhin','일상','가는 글'],
 ['돌|바위','khomi','일상',''],
 ['나무','siru','일상','sirum(숲) 의 뿌리'],
 ['풀','thanyo','일상','푸른 것'],
 ['짐승','khorya','일상',''],
 ['개','pomi','일상',''],
 ['새','aranya','일상','하늘 것'],
 ['물고기','surinya','일상','물 것'],
 ['밀|곡식','hoyam','일상','거둔 것'],
 ['이야기','siran','일상','노래한 것'],
 ['소식','yorathion','일상','가는 소리'],
 ['비','nuryu','일상','']
];
var P=[ // 고유명사  [한국어, 로마자, 갈래, 풀이]
 ['리라도르|대륙','Riratore','땅','별의 땅'],['리라나|별의 호수','Rirana','땅','별의 호수'],['투무너|큰 강','Thumunö','땅','큰 강'],
 ['키로민|키로민 산맥','Khiromin','땅','산들'],['무여시룸|안개 숲','Muyösirum','땅','안개 숲'],
 ['티아란','Thiaran','나라','첫째의 나라'],['투미런','Thumirön','나라','눈의 나라'],['시룸런','Sirumrön','나라','숲의 나라'],
 ['랴나란','Ryanaran','나라','해의 나라'],['하야토닌','Hayathonin','나라','바람의 도시들'],['피요톤|성지','Phiyothon','나라','맹세의 성'],
 ['리라 시라톤|별의 신전','Rira Sirathon','곳','별의 신전'],['도란톤','Toranthon','곳','왕의 성'],['허여툰','Höyöthun','곳','폭풍의 성'],
 ['후린툰','Hurinthun','곳','달의 성'],['피라톤','Phirathon','곳','불의 성'],['탈톤','Thalthon','곳','동전의 도시'],['리칸톤|마탑','Rikhanthon','곳','별의 꼭대기'],
 ['허여너','Höyönö','강','폭풍의 강'],['리니야나','Riniyana','강','별을 보는 강'],['랴미오나','Ryamiona','강','아침의 강'],['요린나','Yorinna','강','길의 강'],
 ['무여너','Muyönö','강','안개의 강'],['미랴나','Miryana','강','꽃의 강'],['하야나','Hayana','강','바람의 강'],
 ['리라티온|대륙어','Rirathion','말','별의 소리'],['시라킨|노래글','Sirakhin','말','노래글'],['키루시라|여덟 번째 노래','Khirusira','말','여덟 번째 노래'],
 ['지란','Ziran','옛 이름','노래의 신 · 잠든 글자 z'],['해란','Hæran','옛 이름','옛 나라 · 잠든 글자 æ'],['카라','Kha\'ra','옛 이름','옛 왕 · 잠든 글자 \''],['응이라','Ngira','옛 이름','첫 산 · 잠든 글자 ng']
];
var NUM=[['하나|한|일|1','thia',1],['둘|두|이|2','rio',2],['셋|세|삼|3','khama',3],['넷|네|사|4','huru',4],['다섯|오|5','yoha',5],
 ['여섯|육|6','sino',6],['일곱|칠|7','nuphu',7],['여덟|팔|8','khiru',8],['아홉|구|9','nyara',9],['열|십|10','ryun',10],['백|100','hyal',100],['천|1000','khiron',1000]];
var V=[ // 움직씨 · 그림씨  [한국어 뿌리(「다」 뺀 것, 여럿은 |), 로마자 뿌리, 갈래, 풀이]  kind: v 움직씨 · a 그림씨
 ['노래하','sira','v',''],['가|떠나','yora','v',''],['오','mio','v',''],['보','niya','v',''],['싸우','thaka','v',''],['지키','thoya','v',''],
 ['살','ria','v',''],['죽','humu','v',''],['먹','khumu','v',''],['사랑하','rao','v',''],['마시','suru','v',''],['고맙','hina','a',''],
 ['미안하','sumu','a',''],['맹세하','phiyo','v',''],['녹','yuru','v',''],['거두','hoya','v',''],['푸르','thana','a',''],
 ['밝','ranya','a',''],['어둡','rönyö','a',''],['작|가깝','thomo','a','멀다 · 가깝다로도 쓴다'],['크|멀','thumu','a','크다 · 멀다'],
 ['떨어지','thuru','v',''],['찬양하','zira','v','옛말 · 잠든 글자 z'],['경배하','numu','v','엎드리다'],['새롭','niro','a',''],
 ['잠들|자','munu','v',''],['깨어나|시작되','hæ','v','옛말 · 잠든 글자 æ'],['가꾸','phana','v',''],['맞이하|만나','rona','v',''],
 ['꽂|찌르','chira','v',''],['끝내','thönu','v',''],['돌아오','yara mio','v','다시 오다'],['없|아니','mure','x','부정 mu + 이다 -re'],
 // 날마다 쓰는 말 (2026-12-18)
 ['좋','khayo','a',''],
 ['나쁘','söru','a',''],
 ['많','ryunu','a','ryun(열) 에서'],
 ['적','thiyo','a','thia(하나) 에서'],
 ['빠르','pharo','a',''],
 ['느리','munyu','a',''],
 ['늙|오래되','hönyu','a',''],
 ['뜨겁|덥','phiro','a','phira(불) 에서'],
 ['차갑|춥','thumyu','a','thumi(눈) 에서'],
 ['배고프|고프','khumyu','a',''],['모르','mu khino','v','알다 + 부정'],
 ['아프','nöyu','a',''],
 ['무섭|두렵','humyu','a','humu(죽다) 에서'],
 ['기쁘','rano','a','ranya(밝다) 에서'],
 ['슬프','nölu','a',''],
 ['아름답|예쁘','miryo','a','mirya(꽃) 에서'],
 ['강하|세','khalo','a',''],
 ['약하','nyumu','a',''],
 ['말하','thiora','v',''],
 ['듣','sono','v',''],
 ['알','khino','v','khin(글) 에서. 모르다 = mu khino'],
 ['묻','sema','v','물음 끝 -se 에서'],
 ['대답하|답하','iama','v','ia(예) 에서'],
 ['주','hano','v',''],
 ['받','nalo','v',''],
 ['사','thalo','v','thal(동전) 에서'],
 ['팔','khyomo','v',''],
 ['찾','nyoha','v',''],
 ['기다리','tharyo','v',''],
 ['돕','phuyu','v',''],
 ['머물|묵','hölyu','v','hölum(집) 에서'],
 ['일어나|오르','khana','v','khan(꼭대기) 에서'],
 ['앉','tolo','v',''],
 ['서','sönu','v',''],
 ['울','nulu','v',''],
 ['웃','rayo','v',''],
 ['걷','ponyo','v','ponu(발) 에서'],
 ['달리|뛰','pharyo','v','pharo(빠르다) 에서'],
 ['쓰|적','khinu','v','khin(글) 에서'],
 ['읽','khinyo','v',''],
 ['열','khöryu','v','khön(문) 에서'],
 ['닫','khömu','v',''],
 ['원하|바라','nyamo','v',''],
 ['믿','phiyu','v','phiyo(맹세) 에서'],
 ['되','yumu','v',''],
 ['하','phano','v',''],
 ['있','ora','v','없다는 mure']
];
var ENDS=[['re','평서'],['se','물음'],['khe','시킴'],['me','함께하자'],['ne','꾸밈']];

/* ── 2. 한글 조각 ── */
var CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',JONG=' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
function dec(ch){var c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return null;return [CHO[Math.floor(c/588)],JUNG[Math.floor(c%588/28)],JONG[c%28].trim()];}
function comp(c,v,j){return String.fromCharCode(0xAC00+CHO.indexOf(c)*588+JUNG.indexOf(v)*28+(j?JONG.indexOf(j):0));}
function isHan(s){return /[가-힣]/.test(s);}

/* 로마자 → 한글 읽기 */
var ON={kh:'ㅋ',th:'ㅌ',ph:'ㅍ',ch:'ㅊ',k:'ㄱ',t:'ㄷ',p:'ㅂ',j:'ㅈ',s:'ㅅ',h:'ㅎ',m:'ㅁ',n:'ㄴ',r:'ㄹ',l:'ㄹ',z:'ㅈ',g:'ㄱ',d:'ㄷ',b:'ㅂ'};
var VW={yo:'ㅛ',ya:'ㅑ',yu:'ㅠ','yö':'ㅕ',a:'ㅏ',o:'ㅗ',u:'ㅜ','ö':'ㅓ',e:'ㅡ',i:'ㅣ','æ':'ㅐ'};
var CD={ng:'ㅇ',n:'ㄴ',l:'ㄹ',m:'ㅁ'};
function norm(s){return s.toLowerCase().replace(/ae/g,'æ').replace(/oe/g,'ö').replace(/'/g,'\u0027');}
function reading(roma){
  if(/\s/.test(roma.trim()))return roma.trim().split(/\s+/).map(reading).join(' ');
  var s=norm(roma).replace(/[^a-zæö'\-]/g,''),i=0,out='',on,vw,cd,m;
  function vowelAt(k){var t=s.slice(k);m=/^(yo|ya|yu|yö|æ|ö|a|o|u|e|i)/.exec(t);return m?m[0]:null;}
  function onsetAt(k){var t=s.slice(k);m=/^(kh|th|ph|ch|ng|k|t|p|j|s|h|m|n|r|l|z|g|d|b)/.exec(t);return m?m[0]:null;}
  while(i<s.length){
    if(s[i]==="'"||s[i]==='-'){i++;continue;}
    on=onsetAt(i);
    if(on==='ng'&&!vowelAt(i+2)){on=null;}            // 받침 ng 가 아니라 첫소리 ng(응)일 때만
    if(on==='ng'){out+='응';i+=2;on='';}
    else if(on&&vowelAt(i+on.length)){i+=on.length;}
    else on='';
    vw=vowelAt(i); if(!vw){i++;continue;}
    i+=vw.length;
    cd='';
    var rest=s.slice(i),c2=/^(ng|n|l|m)/.exec(rest);
    if(c2){var after=rest.slice(c2[0].length);
      if(!vowelAt(i+c2[0].length)&&!(c2[0]==='n'&&/^g/.test(after))){cd=c2[0];i+=cd.length;}   // 다음이 홀소리가 아니면 받침
      else if(c2[0]==='l'&&/^l/.test(after)){cd='l';i+=1;}                                        // ll = ㄹ받침 + ㄹ첫소리
    }
    out+=comp(on?ON[on]:'ㅇ',VW[vw],cd?CD[cd]:'');
  }
  return out;
}
/* 한글(읽기) → 로마자 (사전에 없는 이름을 적을 때 · 한글로 친 리라티온을 읽을 때) */
var ION={'ㄱ':'k','ㅋ':'kh','ㄷ':'t','ㅌ':'th','ㅂ':'p','ㅍ':'ph','ㅈ':'j','ㅊ':'ch','ㅅ':'s','ㅎ':'h','ㅁ':'m','ㄴ':'n','ㄹ':'r','ㅇ':'','ㄲ':'k','ㄸ':'t','ㅃ':'p','ㅆ':'s','ㅉ':'j'};
var IVW={'ㅏ':'a','ㅗ':'o','ㅜ':'u','ㅓ':'ö','ㅡ':'e','ㅣ':'i','ㅛ':'yo','ㅑ':'ya','ㅠ':'yu','ㅕ':'yö','ㅐ':'æ','ㅔ':'e','ㅘ':'oa','ㅝ':'uö','ㅚ':'oe','ㅟ':'ui','ㅢ':'ei','ㅒ':'yæ','ㅖ':'ye','ㅙ':'oæ','ㅞ':'ue'};
var ICD={'ㄴ':'n','ㄹ':'l','ㅁ':'m','ㅇ':'ng','ㄱ':'k','ㅂ':'p','ㄷ':'t','ㅅ':'t','ㅆ':'t','ㅈ':'t','ㅊ':'t','ㅋ':'k','ㅌ':'t','ㅍ':'p','ㅎ':'t'};
function romanize(h){
  var out='',prevL=false;
  for(var i=0;i<h.length;i++){var d=dec(h[i]);if(!d){out+=h[i];prevL=false;continue;}
    var on=ION[d[0]]||'';if(d[0]==='ㄹ'&&prevL)on='l';
    out+=on+(IVW[d[1]]||'')+(d[2]?(ICD[d[2]]||''):'');prevL=d[2]==='ㄹ';}
  return out;
}

/* ── 3. 한국어 움직씨 꼴 만들기 → 뿌리 + 자질 ── */
var FORMS={};  // 한국어 겉꼴 → {v, t:''|'l'|'m', e:'re'|'se'|'khe'|'me'|'ne', p:0|1, h:0|1}
function last(s){return dec(s[s.length-1]);}
function addJong(s,j){var d=last(s);if(!d||d[2])return null;return s.slice(0,-1)+comp(d[0],d[1],j);}
function bright(v){return 'ㅏㅗㅑㅛㅏ'.indexOf(v)>=0;}
function pastStem(st){ // 았/었 붙은 줄기
  var d=last(st),pre=st.slice(0,-1);
  if(!d)return null;
  if(d[2]==='ㅂ'&&'어둡고맙가깝새롭뜨겁차갑무섭두렵아름답'.indexOf(st.slice(-2))>=0){return pre+comp(d[0],d[1],'')+'웠';}   // ㅂ 벗어난 것: 어두웠
  if(d[2]){return st+(bright(d[1])?'았':'었');}
  if(d[0]==='ㅎ'&&d[1]==='ㅏ')return pre+'했';
  if(d[1]==='ㅏ'||d[1]==='ㅐ'||d[1]==='ㅕ')return pre+comp(d[0],d[1],'ㅆ');
  if(d[1]==='ㅗ')return pre+comp(d[0],'ㅘ','ㅆ');
  if(d[1]==='ㅜ')return pre+comp(d[0],'ㅝ','ㅆ');
  if(d[1]==='ㅣ')return pre+comp(d[0],'ㅕ','ㅆ');
  if(d[1]==='ㅚ')return pre+comp(d[0],'ㅙ','ㅆ');
  if(d[1]==='ㅡ'){if(st.slice(-1)==='르')return st+'렀';return pre+comp(d[0],'ㅓ','ㅆ');}
  return st+'었';
}
function stemForms(st){ // 현재 줄기 꼴 몇 가지: [받침 없는 줄기(ㄹ 탈락 등), 매개모음 줄기]
  var d=last(st),pre=st.slice(0,-1);
  if(!d[2])return {bare:st,eu:st,rl:st};                                   // 가
  if(d[2]==='ㄹ')return {bare:pre+comp(d[0],d[1],''),eu:st,rl:pre+comp(d[0],d[1],'')};    // 살 → 사
  if(d[2]==='ㅂ'&&'어둡고맙가깝새롭뜨겁차갑무섭두렵아름답'.indexOf(st.slice(-2))>=0)return {bare:pre+comp(d[0],d[1],'')+'우',eu:pre+comp(d[0],d[1],'')+'우',rl:pre+comp(d[0],d[1],'')+'우',bu:1};
  return {bare:st,eu:st+'으',rl:st+'으'};                                   // 먹 → 먹으
}
function put(form,v,t,e,p,h){if(form&&!FORMS[form])FORMS[form]={v:v,t:t||'',e:e||'re',p:p?1:0,h:h?1:0};}
function gen(st,v,kind){
  var f=stemForms(st),past=pastStem(st),d=last(st),cons=!!d[2]&&!(d[2]==='ㄹ')&&!f.bu;
  var nd=f.bu?f.bare.slice(0,-1)+'운':(cons?st+'은':addJong(f.bare,'ㄴ'));   // 간 · 온 · 산 · 큰 · 밝은 · 어두운
  var pres=kind==='a'?st+'다':(cons?st+'는다':addJong(f.bare,'ㄴ')+'다');
  var hon=f.rl+'시';                                                 // 가시 · 먹으시 · 사시
  put(st+'다',v,'','re');put(pres,v,'','re');
  if(cons||f.bu)put(st+'습니다',v,'','re',1); else put(addJong(f.bare,'ㅂ')+'니다',v,'','re',1);
  put(past+'다',v,'l','re');put(past+'습니다',v,'l','re',1);put(past+'어',v,'l','re');put(past+'어요',v,'l','re',1);
  var fut=(cons||f.bu)?f.rl+'ㄹ':addJong(f.bare,'ㄹ');
  if(cons)fut=st+'을';
  put(fut+' 것이다',v,'m','re');put(fut+'것이다',v,'m','re');put(f.rl+'리라',v,'m','re');put(st+'겠다',v,'m','re');put(st+'겠습니다',v,'m','re',1);put(fut+'게',v,'m','re');put(fut+'게요',v,'m','re',1);put(fut+' 것입니다',v,'m','re',1);
  put(f.rl+'니',v,'','se');put(st+'나',v,'','se');put(st+'느냐',v,'','se');put(st+'니까',v,'','se');
  if(cons||f.bu)put(st+'습니까',v,'','se',1); else put(addJong(f.bare,'ㅂ')+'니까',v,'','se',1);
  put(past+'니',v,'l','se');put(past+'습니까',v,'l','se',1);put(past+'나',v,'l','se');put(st+'겠니',v,'m','se');put(st+'겠습니까',v,'m','se',1);
  var imp=(function(){var dd=last(st),pre=st.slice(0,-1);if(f.bu)return f.bare.slice(0,-1)+'워라';if(dd[2])return st+(bright(dd[1])?'아라':'어라');
    if(dd[0]==='ㅎ'&&dd[1]==='ㅏ')return pre+'해라';if(dd[1]==='ㅏ')return st+'라';if(dd[1]==='ㅗ')return pre+comp(dd[0],'ㅘ','')+'라';if(dd[1]==='ㅜ')return pre+comp(dd[0],'ㅝ','')+'라';
    if(dd[1]==='ㅣ')return pre+comp(dd[0],'ㅕ','')+'라';if(dd[1]==='ㅐ')return st+'라';return st+'어라';})();
  put(imp,v,'','khe');put(f.rl+'라',v,'','khe');put(f.rl+'십시오',v,'','khe',1);put(f.rl+'소서',v,'','khe',1);put(f.rl+'세요',v,'','khe',1);
  put(f.bare+'자',v,'','me');if(cons||f.bu)put(st+'읍시다',v,'','me',1); else put(addJong(f.bare,'ㅂ')+'시다',v,'','me',1);
  put(kind==='a'?nd:(cons?st+'는':f.bare+'는'),v,'','ne');put(nd,v,'l','ne');put(fut,v,'m','ne');
  if(kind==='a'){put(nd,v,'','ne');}
  put(fut+'래',v,'','se');put(fut+'래요',v,'','se',1);put(fut+'까',v,'','se');put(fut+'까요',v,'','se',1);   // 마실래? · 갈까?
  put(st+'고',v,'','re');put(st+'며',v,'','re');put(past+'고',v,'l','re');                                     // 멀고 · 밝으며
  put(hon+'다',v,'','re',0,1);put(addJong(hon,'ㄴ')+'다',v,'','re',0,1);put(hon.slice(0,-1)+'셨다',v,'l','re',0,1);put(hon.slice(0,-1)+'십니다',v,'','re',1,1);
  put(hon.slice(0,-1)+'셨습니다',v,'l','re',1,1);put(hon+'겠다',v,'m','re',0,1);put(hon+'리라',v,'m','re',0,1);put(hon.slice(0,-1)+'십니까',v,'','se',1,1);
  put(hon+'니',v,'','se',0,1);put(hon.slice(0,-1)+'시오',v,'','khe',0,1);put(hon+'는',v,'','ne',0,1);put(addJong(hon,'ㄴ'),v,'l','ne',0,1);
}
var VERBS=[];
V.forEach(function(x){var ko=x[0].split('|');ko.forEach(function(st){var vv={st:st,ro:x[1],kind:x[2],note:x[3],ko:st+'다'};VERBS.push(vv);gen(st,vv,x[2]);});});
Object.keys(FORMS).forEach(function(k){if(!FORMS[k].v||/null|undefined|ㅂ|ㄹ/.test(k))delete FORMS[k];});

/* 리라티온 움직씨 꼴 */
function riVerb(ro,f){
  if(ro==='mure')return 'mure'+(f.p?'n':'');
  var parts=ro.split(' '),root=parts.pop(),head=parts.length?parts.join(' ')+' ':'';
  var s=root+(f.h?'i':'');
  if(f.t==='l')s+=(f.e==='re'?'lle':'l'+f.e); else if(f.t==='m')s+='m'+f.e; else s+=f.e;
  if(f.p&&f.e!=='ne')s+='n';
  return head+s;
}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}

/* ── 4. 사전 찾기표 ── */
var KO2={};   // 한국어 표제 → {ro, kind, note, ko}
var RO2={};   // 로마자(소문자) → {ko(뜻), kind, note}
N.forEach(function(x){x[0].split('|').forEach(function(k){KO2[k]={ro:x[1],kind:x[2],note:x[3],ko:x[0].split('|')[0],type:'n'};});RO2[norm(x[1])]={ko:x[0].split('|')[0],kind:x[2],note:x[3],type:'n'};});
P.forEach(function(x){x[0].split('|').forEach(function(k){KO2[k]={ro:x[1],kind:x[2],note:x[3],ko:x[0].split('|')[0],type:'p'};});RO2[norm(x[1]).replace(/ /g,'')]={ko:x[0].split('|')[0],kind:x[2],note:x[3],type:'p'};});
NUM.forEach(function(x){x[0].split('|').forEach(function(k){KO2[k]={ro:x[1],kind:'수',note:String(x[2]),ko:x[0].split('|')[0],type:'num',n:x[2]};});RO2[x[1]]={ko:String(x[2]),kind:'수',note:'',type:'num',n:x[2]};});
var ROVERB={};V.forEach(function(x){if(x[1].indexOf(' ')>=0||ROVERB[x[1]])return;ROVERB[x[1]]={ko:x[0].split('|')[0]+'다',kind:x[2]==='a'?'그림씨':x[2]==='x'?'부정':'움직씨',note:x[3],full:x[1]};});
var MULTI={};Object.keys(KO2).forEach(function(k){if(k.indexOf(' ')>=0)MULTI[k]=1;});
var PART=[['께서','ri'],['이랑','hi'],['으로써','si'],['로써','si'],['에게서','ti'],['에게','ki'],['한테','ki'],['에서','ti'],['으로','ki'],['보다','pi'],['하고','hi'],
 ['은','ri'],['는','ri'],['이','ri'],['가','ri'],['을','mi'],['를','mi'],['의','ni'],['에','ti'],['로','ki'],['께','ki'],['와','hi'],['과','hi'],['랑','hi'],['도','ri'],['만','ri']];
var PKO={ri:'은/는/이/가',mi:'을/를',ni:'의',ti:'에/에서',ki:'(으)로/에게',hi:'와/과',si:'(으)로써',pi:'보다','in':'들'};
var COUNTERS=['곡','개','닢','명','잔','사람','마리','자루','채','척','날','해','번'];

function numToRi(n){ // 10진 조립: 23 = rio ryun khama
  if(n<=0||n>9999)return null;var o=[],u={1000:'khiron',100:'hyal',10:'ryun'},units=[1000,100,10];var d=['','thia','rio','khama','huru','yoha','sino','nuphu','khiru','nyara'];
  units.forEach(function(k){var q=Math.floor(n/k);if(q){if(q>1)o.push(d[q]);o.push(u[k]);n-=q*k;}});if(n)o.push(d[n]);return o.join(' ');
}
function koNum(tok){ // 한국어 수 → 숫자
  if(/^\d+$/.test(tok))return +tok;var e=KO2[tok];if(e&&e.type==='num')return e.n;
  var m=/^(열|스물|서른|마흔|쉰|예순|일흔|여든|아흔)(하나|한|둘|두|셋|세|넷|네|다섯|여섯|일곱|여덟|아홉)?$/.exec(tok);
  if(m){var tens={열:10,스물:20,서른:30,마흔:40,쉰:50,예순:60,일흔:70,여든:80,아흔:90}[m[1]];return tens+(m[2]?KO2[m[2]].n:0);}
  return null;
}

/* ── 5. 한국어 → 리라티온 ── */
function stripPart(t){ // 토씨 떼기(「에게는」처럼 둘 겹친 것도) → [몸, 토씨]
  var w=t,pk='',n=0;
  while(n<2){var hit=null;for(var i=0;i<PART.length;i++){var p=PART[i];if(w.length>p[0].length&&w.slice(-p[0].length)===p[0]){hit=p;break;}}
    if(!hit)break;w=w.slice(0,-hit[0].length);if(!pk||hit[1]!=='ri')pk=hit[1];n++;if(hit[1]!=='ri')break;}
  return [w,pk];
}
function toRi(text,unkMode){ // unkMode: 'ko'(모르는 말은 한글 그대로 · 기본) · 'roma'(소리 옮김) · '?'
  unkMode=unkMode||'ko';
  var toks=text.replace(/[“”"「」『』]/g,' ').split(/\s+/).filter(Boolean),out=[],i,t;
  for(i=0;i<toks.length;i++){
    t=toks[i];var punct='';var pm=/([.,!?…]+)$/.exec(t);if(pm){punct=pm[1];t=t.slice(0,-punct.length);}
    if(!t){continue;}
    var before=out.length;
    // 두 낱말짜리: 「지킬 것이다」 같은 움직씨 꼴, 「그 사람」 같은 이름씨
    if(i+1<toks.length){var t2=toks[i+1].replace(/[.,!?…]+$/,''),j=t+' '+t2;
      if(FORMS[j]){var F2=FORMS[j];out.push({ko:j,ro:riVerb(F2.v.ro,F2),gl:verbGloss(F2),kind:F2.v.kind==='a'?'그림씨':'움직씨'});i++;punct=(/([.,!?…]+)$/.exec(toks[i])||['',''])[1];}
      else{var sp=stripPart(t2),j2=t+' '+sp[0];if(MULTI[j2]){var e2=KO2[j2];out.push({ko:j,ro:e2.ro.replace(/ /g,'')+sp[1],gl:e2.ko+(sp[1]?' + '+PKO[sp[1]]:''),kind:e2.kind});i++;punct=(/([.,!?…]+)$/.exec(toks[i])||['',''])[1];}}
      if(out.length>before){if(punct)out[out.length-1].ro+=punct;continue;}}
    // 부정 「안 ~」
    if(t==='안'||t==='못'){out.push({ko:t,ro:'mu',gl:'부정',kind:'부정'});continue;}
    // 「~지 않다 · ~지 마라」
    if(/지$/.test(t)&&i+1<toks.length&&/^(않|마|못하)/.test(toks[i+1])){
      var st=t.slice(0,-1),vv=null;VERBS.forEach(function(x){if(!vv&&x.st===st)vv=x;});
      var nf=FORMS['하'+toks[i+1].replace(/^않/,'').replace(/^못하/,'').replace(/^마라$/,'해라').replace(/^마십시오$/,'하십시오').replace(/[.,!?]+$/,'')];
      var f=nf||{t:'',e:/마/.test(toks[i+1])?'khe':'re',p:/습니|십시오|세요/.test(toks[i+1])?1:0,h:0};
      if(vv){out.push({ko:t+' '+toks[i+1],ro:'mu '+riVerb(vv.ro,f),gl:vv.ko+' (부정)',kind:'움직씨'});i++;continue;}
    }
    // 「~ 번째 + 이름씨」 → 수+이름씨 한 낱말
    if(t==='번째'&&out.length&&out[out.length-1].n!=null&&i+1<toks.length){var nn=KO2[toks[i+1].replace(/[.,!?]+$/,'')];
      if(nn&&nn.type!=='num'){var prev=out.pop();out.push({ko:prev.ko+' 번째 '+toks[i+1],ro:cap(prev.ro+nn.ro),gl:prev.ko+' 번째 '+nn.ko,kind:'서수'});i++;continue;}}
    if(COUNTERS.indexOf(t)>=0&&out.length&&out[out.length-1].n!=null){out[out.length-1].ko+=' '+t;continue;}
    // 수
    var num=koNum(t);if(num!=null){var nr=numToRi(num);if(nr){out.push({ko:t,ro:nr,gl:String(num),kind:'수',n:num});continue;}}
    // 움직씨 꼴
    if(FORMS[t]){var F=FORMS[t];out.push({ko:t,ro:riVerb(F.v.ro,F),gl:verbGloss(F),kind:F.v.kind==='a'?'그림씨':'움직씨'});if(punct)out[out.length-1].ro+=punct;continue;}
    // 「이름씨 + 이다」
    var cm=/^(.+?)(입니다|이다|이에요|예요|였다|이었다|였습니다|이었습니다|이었어요|였어요|이니|입니까|이냐|이야)$/.exec(t);
    if(cm&&(KO2[cm[1]]||!FORMS[t])){var base=KO2[cm[1]],pol=/니다|에요|요|까$/.test(cm[2])?1:0,past=/었|였/.test(cm[2])?'l':'',q=/니$|까$|냐$/.test(cm[2])?'se':'re';
      var nro=base?base.ro:cap(romanize(cm[1]));
      out.push({ko:t,ro:nro+(past?(q==='re'?'lle':'l'+q):q)+(pol?'n':''),gl:(base?base.ko:cm[1]+'(이름)')+' + 이다'+(pol?' · 공손':''),kind:base?'이름씨':'이름'});if(punct)out[out.length-1].ro+=punct;continue;}
    // 이름씨 (+들) (+토씨)
    var sp1=stripPart(t),found=null,pk='',plural='';
    [[t,''],sp1].forEach(function(c){if(found)return;var w=c[0],pl='';if(/들$/.test(w)&&w.length>1&&!KO2[w]){w=w.slice(0,-1);pl='in';}
      if(KO2[w]&&KO2[w].type!=='num'){found=KO2[w];pk=c[1];plural=pl;}});
    if(found){out.push({ko:t,ro:found.ro.replace(/ /g,'')+plural+pk,gl:found.ko+(plural?' + 들':'')+(pk?' + '+PKO[pk]:''),kind:found.type==='p'?'이름':found.kind});if(punct)out[out.length-1].ro+=punct;continue;}
    // 모르는 말: 로마자로 흘려보내지 않고 ? 로 비운다(2026-12-18). 이름이라면 쓸 수 있게 소리 옮김은 name 에 따로 둔다
    var nm=cap(romanize(sp1[0]))+sp1[1],uro=unkMode==='roma'?nm:unkMode==='?'?'?'+sp1[1]:sp1[0]+(sp1[1]?'-'+sp1[1]:'');
    out.push({ko:t,ro:uro,name:nm,gl:'리라티온에 없는 말'+(sp1[1]?' + '+PKO[sp1[1]]:'')+(unkMode==='roma'?' · 소리 옮김(이야기 속 사람이 되읽음)':unkMode==='ko'?' · 한글 그대로':''),kind:'?',unk:1});
    if(punct)out[out.length-1].ro+=punct;
  }
  // 「왕이 아니다」: 아니다 앞 이름씨의 토씨를 뗀다
  for(i=1;i<out.length;i++){if(/^mure/.test(out[i].ro)&&/ri$/.test(out[i-1].ro)&&!out[i-1].unk)out[i-1].ro=out[i-1].ro.replace(/ri$/,'');}
  var sent=out.map(function(x){return x.ro;}).join(' ');
  if(sent)sent=cap(sent);
  return {roma:sent,hangul:out.map(function(x){if(x.unk)return x.ro;return reading(x.ro.replace(/[.,!?…]+$/,''))+(/[.,!?…]+$/.exec(x.ro)||[''])[0];}).join(' '),words:out,unknown:out.filter(function(x){return x.unk;}).map(function(x){return x.ko;})};
}
var MOOD={re:'평서',se:'물음',khe:'시킴',me:'함께하자',ne:'꾸밈'};
function featGloss(f){return (f.t==='l'?' · 지난 일':f.t==='m'?' · 올 일':'')+(f.h?' · 높임':'')+(f.p?' · 공손':'')+' · '+MOOD[f.e];}
function verbGloss(F){return F.v.ko+featGloss(F);}

/* ── 6. 리라티온 → 한국어 ── */
var PARTS=['ri','mi','ni','ti','ki','hi','si','pi'];
function parseVerb(w){ // 뿌리 + [i] + (lle | [l|m] + 끝) + [n]
  if(w==='mure'||w==='muren')return {root:'mure',h:false,t:'',e:'re',p:w==='muren'};
  for(var cut=w.length-2;cut>0;cut--){var root=w.slice(0,cut),rest=w.slice(cut);if(!ROVERB[root])continue;
    var mm=/^(i)?(?:(lle)|(l|m)?(re|se|khe|me|ne))(n)?$/.exec(rest);if(!mm)continue;
    return {root:root,h:!!mm[1],t:mm[2]||mm[3]==='l'?'l':mm[3]==='m'?'m':'',e:mm[2]?'re':mm[4],p:!!mm[5]};}
  return null;
}
function glossVerb(pv,neg,yara){var v=ROVERB[pv.root];
  if(pv.root==='mure')return (neg?'(부정) ':'')+'없다 · 아니다'+(pv.p?' · 공손':'');
  var ko=(yara&&pv.root==='mio')?'돌아오다':v.ko;
  return (neg?'(부정) ':'')+ko+featGloss(pv);
}
function lookupNoun(w){ // 이름씨 (+in) (+토씨) → {ko, pk, pl}
  var cands=[[w,'']];PARTS.forEach(function(p){if(w.length>p.length+1&&w.slice(-p.length)===p)cands.push([w.slice(0,-p.length),p]);});
  for(var c=0;c<cands.length;c++){var b=cands[c][0],pl='';if(/in$/.test(b)&&b.length>3&&!RO2[b]){b=b.slice(0,-2);pl='in';}
    if(RO2[b])return {e:RO2[b],pk:cands[c][1],pl:pl,base:b};
    // 겹낱말: 두 이름씨
    for(var k=2;k<b.length-1;k++){var a=b.slice(0,k),z=b.slice(k);if(RO2[a]&&RO2[z]&&RO2[a].type==='n'&&RO2[z].type==='n')return {e:{ko:RO2[a].ko+'의 '+RO2[z].ko,kind:'겹낱말',note:a+' + '+z},pk:cands[c][1],pl:pl,base:b};}
  }
  return null;
}
function toKo(text){
  var raw=text.split(/\s+/).filter(Boolean),out=[],neg=false,yara=false;
  raw.forEach(function(t0){
    var punct='',pm=/([.,!?…]+)$/.exec(t0);if(pm){punct=pm[1];t0=t0.slice(0,-punct.length);}
    if(!t0)return;
    var w=isHan(t0)?romanize(t0):norm(t0);w=w.replace(/[^a-zæö']/g,'');
    if(!w)return;
    var item={ro:(isHan(t0)?w:t0)+punct,hg:reading(w)+punct};
    if(w==='mu'){neg=true;item.gl='(부정) 안 ~';item.kind='부정';out.push(item);return;}
    var pv=parseVerb(w),nn=lookupNoun(w),ex=RO2[w];
    if(ex&&ex.type!=='n'){ // 고유명사 · 수는 그대로
      if(ex.type==='num'){var prev=out[out.length-1];
        if(prev&&prev.num!=null){ // 수 묶음: 2 10 3 = 23
          if(ex.n>=10){prev.num=(prev.last<10?prev.last:1)*ex.n+(prev.num-(prev.last<10?prev.last:0));}else prev.num+=ex.n;
          prev.last=ex.n;prev.ro+=' '+item.ro;prev.hg+=' '+item.hg;prev.gl=String(prev.num);return;}
        item.num=ex.n;item.last=ex.n;}
      item.gl=ex.ko;item.kind=ex.kind;item.note=ex.note;out.push(item);return;}
    if(pv&&!(nn&&!nn.pk&&!nn.pl)){item.gl=glossVerb(pv,neg,yara);item.kind=pv.root==='mure'?'부정':ROVERB[pv.root].kind;item.note=pv.root==='mure'?'':ROVERB[pv.root].note;
      if(neg&&out.length)out[out.length-1].gl='부정 (뒤 움직씨에 붙음)';neg=false;yara=false;out.push(item);return;}
    if(nn){item.gl=nn.e.ko+(nn.pl?'들':'')+(nn.pk?' + '+PKO[nn.pk]:'');item.kind=nn.e.kind;item.note=nn.e.note;yara=(w==='yara');out.push(item);return;}
    if(pv){item.gl=glossVerb(pv,neg,yara);item.kind=ROVERB[pv.root].kind;neg=false;out.push(item);return;}
    // 이름씨 + 이다: khanoren = 누구입니까 (2026-12-18)
    var cp=/^(.+?)(l?)(re|se)(n?)$/.exec(w),cn=cp&&lookupNoun(cp[1]);
    if(cn&&!cn.pk&&!cn.pl){item.gl=cn.e.ko+' + 이다'+(cp[2]?' · 지난 일':'')+(cp[3]==='se'?' · 물음':'')+(cp[4]?' · 공손':'');item.kind='이름씨+이다';item.note=cn.e.note;out.push(item);return;}
    item.gl='사전에 없는 말';item.kind='?';item.unk=1;out.push(item);
  });
  return {words:out,gloss:out.map(function(x){return x.gl;}).join(' · ')};
}

/* ── 7. 사전 목록 (화면용) ── */
var LEX=[];
N.forEach(function(x){LEX.push({ko:x[0].split('|').join(' · '),ro:x[1],hg:reading(x[1]),kind:x[2],note:x[3]});});
V.forEach(function(x){LEX.push({ko:x[0].split('|').map(function(s){return s+'다';}).join(' · '),ro:x[1],hg:reading(x[1].split(' ').pop()),kind:x[2]==='a'?'그림씨':x[2]==='x'?'부정':'움직씨',note:x[3]});});
NUM.forEach(function(x){LEX.push({ko:x[0].split('|').slice(0,-1).join(' · ')+' ('+x[2]+')',ro:x[1],hg:reading(x[1]),kind:'수',note:''});});
P.forEach(function(x){LEX.push({ko:x[0].split('|').join(' · '),ro:x[1],hg:reading(x[1]),kind:x[2],note:x[3]});});

window.RT={toRi:toRi,toKo:toKo,reading:reading,romanize:romanize,LEX:LEX,VERBS:VERBS,FORMS:FORMS,PARTS:PKO,ENDS:ENDS};
})();
