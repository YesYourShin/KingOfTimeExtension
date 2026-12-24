// Both the extension popup and the timecard load this file.
const wtJa = {
  '미래 예상':'今後の見込み','오늘 추가 예상':'本日の加算見込','내일부터 추가':'明日以降の加算',
  '월말 예상 실 근무 시간 합계':'月末実働時間合計（見込）','월 기준 대비':'月間基準との差','예정 입력':'予定の入力',
  '로그인 페이지를 열지 못했습니다. 다시 시도해 주세요.':'ログインページを開けませんでした。もう一度お試しください。',
  '월간':'月間','오늘':'今日','내일부터':'明日以降','초기화':'リセット','미반영':'未反映',
  '실 근무 시간':'実働時間','어제까지 기준 근무시간':'昨日までの基準勤務時間','퇴근 시간':'退勤時刻','입력한 실 근무 시간':'入力した実働時間','누적 차분':'累計差分','추가 예상':'加算見込',
  '필요 근무시간':'残り必要時間',
  '근무시간 차분':'勤務時間差分','예상 누적 차분':'累計差分見込',
  '타임카드 기준':'タイムカード基準',
  '퇴근 시각 입력 후 Enter로 적용':'退勤時刻を入力しEnterで反映',
  '새로고침 ↻':'更新 ↻',
  '아이디':'ログインID','비밀번호':'パスワード','로그인':'ログイン','로그아웃':'ログアウト',
  '비밀번호는 저장하지 않습니다. 사이트 세션이 유효한 동안 로그인이 유지됩니다.':'パスワードは保存しません。セッションが有効な間はログイン状態が続きます。',
  '출근 시간':'出勤時刻','예상 퇴근 시간':'退勤予定時刻','기록 없음':'記録なし',
  '근무시간 요약':'勤務時間サマリー','월 기준 근무시간':'月間基準時間','월 실제 총 근무시간':'月間実働合計',
  '월 필요 근무시간':'月間残り必要時間','기준 근무시간':'基準時間','어제까지':'昨日まで',
  '기준 근무시간 (어제까지)':'基準時間（昨日まで）','실제 총 근무시간':'実働時間合計','차이':'差引時間',
  '남은 유급휴가':'有休残日数','일':'日','시간 조정':'時間調整','퇴근 조정':'退勤時刻の調整',
  '±시.분 입력 후 Enter로 적용 · Esc로 취소':'±時.分を入力し、Enterで反映・Escで取消',
  '마지막 새로고침':'最終更新','근무 내역 확인 중…':'勤務データを確認中…',
  '공식 로그인 페이지 열기 ↗':'公式ログインページを開く ↗','타임카드 열기 ↗':'タイムカードを開く ↗',
  '로그인 중…':'ログイン中…','로그아웃 중…':'ログアウト中…','조회 중…':'取得中…','세션 복구 중…':'再接続中…',
  '예: 1.30 또는 -0.15 (24시간 미만)':'例：1.30 または -0.15（24時間未満）',
  '공식 로그인 페이지에서 인증을 확인해 주세요.':'公式ログイン画面で認証をご確認ください。',
  '세션 복구 시간이 초과됐습니다. 다시 시도해 주세요.':'再接続がタイムアウトしました。もう一度お試しください。',
  '공식 페이지에서 로그아웃을 확인해 주세요.':'公式画面でログアウトをご確認ください。',
  '공식 페이지에서 로그아웃 완료 여부를 확인해 주세요.':'公式画面でログアウトが完了したかご確認ください。',
  '로그아웃했습니다.':'ログアウトしました。','공식 페이지에서 로그인해 주세요.':'公式画面からログインしてください。',
  'KING OF TIME에서 로그인 상태를 확인하고 있습니다.':'KING OF TIMEのログイン状態を確認しています。',
  '자동 복구가 되지 않았습니다. 다시 로그인해 주세요.':'再接続できませんでした。もう一度ログインしてください。',
  '로그인을 확인하지 못했습니다. 추가 인증은 공식 로그인 페이지에서 진행해 주세요.':'ログインを確認できませんでした。追加認証は公式ログイン画面で行ってください。',
  '세션이 만료되었거나 타임카드를 찾지 못했습니다.':'セッションが切れたか、タイムカードが見つかりません。',
  '이전 조회값입니다. ':'前回のデータを表示しています。',
  '연결 실패. 공식 페이지에서 타임카드를 확인해 주세요.':'接続できません。公式画面でタイムカードをご確認ください。',
  '타임카드를 열지 못했습니다. 다시 시도해 주세요.':'タイムカードを開けませんでした。もう一度お試しください。',
  '공식 페이지에서 이번 달 타임카드를 열어 주세요.':'公式画面で今月のタイムカードを開いてください。',
  '클릭하여 수정 · Enter로 가상 계산 · Esc로 취소':'クリックで編集・Enterで仮計算・Escでキャンセル',
  '실근무시간 (가상 계산)':'実働時間（仮計算）',
  '8.30 또는 8:30 형식으로 입력하세요 (분은 00~59)':'8.30 または 8:30 の形式で入力してください（分は00〜59）'
};
let wtLang='ja';
function wtText(key){
  return wtLang==='ja' ? wtJa[key] ?? key : key;
}
function leaveLabel(d){
  return wtText('미반영')+' '+(wtLang==='ja' ? '有給 '+d.fullDays+'件 · 半休 '+d.halfDays+'件' :
    '휴가 '+d.fullDays+'건 · 반차 '+d.halfDays+'건');
}
function planCount(f){
  return wtLang==='ja'?'入力 '+f.entered+'日 · 未入力 '+f.defaults+'日':'입력 '+f.entered+'일 · 미입력 '+f.defaults+'일';
}
// An open tab can outlive its extension context. Chrome may throw before returning a Promise.
async function wtCall(action){
  if(!chrome.runtime?.id)throw Error('Extension context invalidated.');
  return action();
}
async function bindLanguage(scope,render){
  const select=scope.querySelector('.wt-language');
  const apply=value=>{
    wtLang=value==='ko'?'ko':'ja';
    select.value=wtLang;
    scope.lang=wtLang;
    scope.querySelectorAll('[data-wt]').forEach(el=>{el.textContent=wtText(el.dataset.wt)});
    render();
  };
  const {language}=await chrome.storage.local.get('language');
  apply(language);
  chrome.storage.onChanged.addListener((changes,area)=>{
    if(area==='local' && changes.language)apply(changes.language.newValue);
  });
  select.onchange=async()=>{
    try{
      await wtCall(()=>chrome.storage.local.set({language:select.value}));
    }catch{
      select.value=wtLang;
      const message=scope.querySelector('.wt-error, #status');
      if(message)message.textContent=wtLang==='ja'
        ?'言語を保存できません。ページを再読み込みしてください。'
        :'언어를 저장하지 못했습니다. 페이지를 새로고침하세요.';
    }
  };
}

// Shared by the timecard content script and the toolbar popup.
const pad = n => String(n).padStart(2,'0');
const fmt = m => Math.floor(Math.abs(m)/60)+':'+pad(Math.abs(m)%60);
const clock = m => pad(Math.floor(m/60))+':'+pad(m%60);
const parse = s => {
  const a = /^(-?)(\d{1,4})(?:[.:]([0-5]\d))?$/.exec(s.trim());
  return a ? (a[1] ? -1 : 1)*(Number(a[2])*60+Number(a[3]||0)) : NaN;
};
// Only expand digits typed into an editor. Official totals can exceed 99 hours.
function parseTimeInput(value){
  const text=value.trim().replace(/^(\d{1,2})(\d{2})$/,'$1:$2');
  return /^\d{1,2}[:.][0-5]\d$/.test(text)?parse(text):NaN;
}
function timeFormatError(){
  return wtLang==='ja'?'時刻は3〜4桁、分は00〜59で入力してください。例：930、1830':
    '시각은 3~4자리, 분은 00~59로 입력하세요. 예: 930, 1830';
}
// Enter and blur share one commit. Escape and programmatic redraws must not save.
function bindTimeEvents(input,prior,limit,commit,changed,cancel){
  input.setCustomValidity('');
  paintTime(input,prior);
  input.onfocus=()=>input.select();
  input.oninput=()=>{
    input.setCustomValidity('');
    paintTime(input,prior);
    changed?.();
  };
  let committing=false;
  function submit(blur){
    if(committing || input.disabled)return;
    committing=true;
    try{
      if(commit(blur) && !blur)input.blur();
    }finally{committing=false;}
  }
  input.onblur=()=>{
    if(input.value!==prior)submit(true);
  };
  input.onkeydown=e=>{
    e.stopPropagation();
    if(e.isComposing || input.disabled)return;
    if(e.key==='ArrowUp' || e.key==='ArrowDown'){
      e.preventDefault();
      const minutes=parseTimeInput(input.value);
      const next=minutes+(e.key==='ArrowUp'?1:-1);
      if(!Number.isFinite(minutes) || next<0 || next>=limit)return;
      input.value=clock(next);
      input.oninput();
      input.select();
    }else if(e.key==='Escape'){
      e.preventDefault();
      input.value=prior;
      input.setCustomValidity('');
      paintTime(input,prior);
      input.blur();
      cancel?.();
    }else if(e.key==='Enter'){
      e.preventDefault();
      submit(false);
    }
  };
}
function paintTime(input,saved){
  input.dataset.timeState=!input.value.trim()?'empty':input.value===saved?'saved':'editing';
}
function leaveType(row){
  const cell=row.querySelector('td[data-ht-sort-index="SCHEDULE"]');
  const schedule=(cell?.textContent||'').normalize('NFKC').replace(/\s/g,'');
  if(/取消|却下|時間休|時間有|分休|時間単位|分単位|\d+(時間|分)/.test(schedule))return null;
  if(/無給|無休|欠勤|休職/.test(schedule))return /半休|半日|午前|午後|AM|PM/i.test(schedule)?null:'off';
  if(/半休|半日|午前休|午後休|半有休|半有給/.test(schedule))return 'half';
  if(/^(休日|公休|所定休日|法定外?休日|会社休日|祝日|休み)$/.test(schedule))return 'off';
  if(!/(有休|有給|年休|休暇|代休|振休|特休)/.test(schedule))return null;
  return /AM|PM|午前|午後/i.test(schedule)?'half':'full';
}
function read(doc, currentOnly=true) {
  const today=new Date(), month=today.getFullYear()+'/'+pad(today.getMonth()+1);
  const selected=doc.querySelector('#select_year_month_picker')?.value;
  if (currentOnly && selected && selected!==month) throw Error('공식 페이지에서 이번 달 타임카드를 열어 주세요.');
  const period=selected || month;
  const totalCell=doc.querySelector('.htBlock-normalTable.specific-table td.custom1');
  const total=parse(totalCell?.textContent || '');
  const monthBase=parse(totalCell?.parentElement.cells[0].textContent || '');
  const rows=doc.querySelectorAll('.htBlock-adjastableTableF_inner tbody tr');
  const missing=[],future=[],official={};
  let todayBase=0,todayEditable=false,actualEnd=null,todayWork=null;
  let target=0,start=null,found=false,notPast=0,fullDays=0,halfDays=0,remainingDays=0;
  for (const row of rows) {
    const day=row.querySelector('td[data-ht-sort-index="FULL_DATE"]');
    const md=day?.textContent.match(/(\d\d)\/(\d\d)/);
    if (!md) continue;
    const date=period.slice(0,4)+'/'+md[1]+'/'+md[2];
    const now=month+'/'+pad(today.getDate());
    const dayType=row.querySelector('td[data-ht-sort-index="WORK_DAY_TYPE"]')?.textContent.replace(/\s/g,'') || '';
    const weekday=day.matches('.htBlock-scrollTable_day:not(.htBlock-scrollTable_saturday):not(.htBlock-scrollTable_sunday)')
      && !/休日|公休|祝日/.test(dayType);
    if (date<now && weekday) target+=480;
    const recorded=parse(row.querySelector('td[data-ht-sort-index="CUSTOM_DISPLAY_NAME_1"]')?.textContent || '');
    if(date!==now && weekday && period===month){
      const type=leaveType(row);
      const stamp=key=>{
        const cell=row.querySelector('td[data-ht-sort-index="'+key+'_TIMERECORD"]');
        const time=cell?.textContent.normalize('NFKC').match(/\d{1,2}:[0-5]\d/);
        return time?clock(parse(time[0])):'';
      };
      const arrival=stamp('START'),departure=stamp('END');
      const locked=key=>!!row.querySelector('td[data-ht-sort-index="'+key+'"]')?.textContent.trim();
      official[date]={arrival,departure,work:Number.isFinite(recorded)?recorded:null,
        schedule:row.querySelector('td[data-ht-sort-index="SCHEDULE"]')?.textContent.trim() || ''};
      const editable=date<now ? (!arrival || !departure || !(recorded>0))
        : !(recorded>0) || (type==='half' && recorded===240 && (!arrival || !departure));
      if(type!=='full' && type!=='off' && editable){
        const rest=parse(row.querySelector('td[data-ht-sort-index="CUSTOM_DISPLAY_NAME_5"]')?.textContent || '');
        const schedule=row.querySelector('td[data-ht-sort-index="SCHEDULE"]')?.textContent.normalize('NFKC') || '';
        const periodType=/午前|AM/i.test(schedule)?'am':/午後|PM/i.test(schedule)?'pm':null;
        const list=date<now?missing:future;
        list.push({date,arrival,departure,arrivalLocked:locked('START_TIMERECORD'),departureLocked:locked('END_TIMERECORD'),
          workLocked:locked('CUSTOM_DISPLAY_NAME_1'),rest:rest>=0?rest:null,half:type==='half',
          halfPeriod:type==='half'?periodType:null,recorded:recorded>0?recorded:0});
      }
    }
    if(date>=now && recorded>0)notPast+=recorded;
    if (date>=now && weekday) {
      const type=leaveType(row);
      const finished=date===now && /\d{1,2}:\d{2}/.test(row.querySelector('td[data-ht-sort-index="END_TIMERECORD"]')?.textContent || '');
      if(date===now && !finished && type!=='off')todayBase=Math.max(0,480-(recorded>0?recorded:0));
      if(!finished && type!=='full' && type!=='off')remainingDays++;
      if(date>now && !(recorded>0)){
        if(type==='full') fullDays++;
        if(type==='half') halfDays++;
      }
    }
    if (date===now) {
      found=true;
      const rest=parse(row.querySelector('td[data-ht-sort-index="CUSTOM_DISPLAY_NAME_5"]')?.textContent || '');
      const schedule=row.querySelector('td[data-ht-sort-index="SCHEDULE"]')?.textContent.normalize('NFKC') || '';
      const type=leaveType(row)==='half'?(/午前|AM/i.test(schedule)?'am':/午後|PM/i.test(schedule)?'pm':'half'):'work';
      todayWork={type,rest:rest>=0?rest:null,recorded:Number.isFinite(recorded)?recorded:null};
      const endStamp=row.querySelector('td[data-ht-sort-index="END_TIMERECORD"]')?.textContent.match(/\d{1,2}:\d\d/);
      if(endStamp)actualEnd=parse(endStamp[0]);
      todayEditable=weekday && !['off','full'].includes(leaveType(row)) && !endStamp;
      const stamp=row.querySelector('td[data-ht-sort-index="START_TIMERECORD"]')?.textContent.match(/\d{1,2}:\d\d/);
      if(stamp) start=parse(stamp[0]);
    }
  }
  if ((currentOnly && !found) || !Number.isFinite(total)) return null;
  const label=Array.from(doc.querySelectorAll('label.holiday_count')).find(el=>/^(有休|有給休暇|年休)$/.test(el.textContent.trim()));
  const balance=label?.closest('li')?.querySelector('div.holiday_count')?.textContent.normalize('NFKC').match(/残\s*([+-]?\d+(?:\.\d+)?)/);
  const paidLeave=balance ? Number(balance[1]) : null;
  return {total,target,start,today,todayWork,todayBase,todayEditable,actualEnd,notPast,paidLeave,fullDays,halfDays,remainingDays,missing,future,official,current:period===month && found,monthBase:Number.isFinite(monthBase)?monthBase:null};
}

function colorHours(element,delta){
  element.style.color=delta>0?'var(--wt-positive,#16803c)':delta<0?'var(--wt-negative,#c62828)':'';
}
function monthly(data){
  const credit=data.fullDays*480+data.halfDays*240;
  const actual=data.total+credit;
  const remaining=data.monthBase===null?null:data.monthBase-actual;
  return {credit,actual,remaining};
}

function defaultShift(item){
  return {arrival:item.arrival,departure:item.departure,type:item.half?(item.halfPeriod || 'half'):'work'};
}
function shiftMinutes(item,edit){
  if(!edit && item.arrival && item.departure && !item.recorded)edit=defaultShift(item);
  if(!edit)return null;
  if(edit.type==='full')return 480;
  const from=parse(edit.arrival),to=parse(edit.departure);
  if(!Number.isFinite(from) || !Number.isFinite(to))return null;
  if(to<=from || to-from>1440 || edit.type==='half')return null;
  // Half days already exclude lunch by clipping the working interval.
  if(edit.type==='am' || edit.type==='pm'){
    const worked=edit.type==='am'?to-Math.max(from,13*60+30):Math.min(to,12*60+30)-from;
    return worked>0?worked+240:null;
  }
  const worked=to-from-(item.rest ?? 60);
  return worked>0?worked:null;
}
function todayPlan(data,saved){
  const date=new Date(data.updated ?? data.today).toDateString();
  const editable=data.todayEditable!==false && date===new Date().toDateString();
  const plan=editable && saved?.date===date?saved:null;
  const start=data.start ?? plan?.start ?? null;
  const base=start==null?null:start+540;
  const end=data.actualEnd ?? (start!=null && plan?.minutes>=start?plan.minutes:base);
  const shift=base==null?0:end-base;
  return {start,end,shift,editable,date,changed:editable && (start!==data.start || shift!==0)};
}
function bindTodayTime(input,key,data,plan,save){
  const prior=plan[key]==null?'':clock(plan[key]);
  input.disabled=!plan.editable || (key==='start'?data.start!=null:plan.start==null);
  input.value=prior;
  input.placeholder='--:--';
  const limit=key==='end' && plan.start+540>=1440?plan.start+1440:1440;
  bindTimeEvents(input,prior,limit,()=>{
    if(plan.date!==new Date().toDateString())return false;
    const n=parseTimeInput(input.value);
    const start=key==='start'?n:plan.start;
    const end=key==='end'?n:plan.shift?plan.end:start+540;
    if(!Number.isFinite(n) || start>=1440 || end<start || end>=(start+540>=1440?start+1440:1440)){
      input.setCustomValidity(!Number.isFinite(n)?timeFormatError():end<start?wtText('출근 시간보다 이른 시각은 입력할 수 없습니다.'):
        (wtLang==='ja'?'時刻を確認してください。例：0930':'시각을 확인해 주세요. 예: 0930'));
      input.reportValidity();
      return;
    }
    const next={date:plan.date};
    if(start!==data.start)next.start=start;
    if(end!==start+540)next.minutes=end;
    input.value=clock(n);
    paintTime(input,input.value);
    save(next.start==null && next.minutes==null?null:next);
    return true;
  });
}
function forecast(data,plannedEnd){
  let entered=0,enteredMinutes=0,credited=0,daysOff=0;
  const rows=data.future || [];
  for(const row of rows){
    const minutes=shiftMinutes(row,row.edit);
    if(minutes!=null){
      entered++;
      enteredMinutes+=minutes;
      if(row.edit.type==='full')daysOff++;
    }
    // The monthly figure already includes recorded hours or pending paid leave.
    credited+=row.recorded || (row.half?240:0);
  }
  const defaults=rows.length-entered;
  const future=enteredMinutes+defaults*480-credited;
  const today=data.todayBase?Math.max(0,data.todayBase+todayPlan(data,plannedEnd).shift):0;
  const total=monthly(data).actual+today+future;
  return {entered,enteredMinutes,defaults,credited,daysOff,today,future,total,
    diff:data.monthBase==null?null:total-data.monthBase};
}
if(location.protocol==='https:'){
  // Remove controls left by a previous instance before reading the official columns.
  document.querySelectorAll('.htBlock-adjastableTableF_inner .wt-virtual, #wt-month-summary').forEach(node=>node.remove());
  document.querySelectorAll('.htBlock-adjastableTableF_inner .wt-plan').forEach(cell=>cell.classList.remove('wt-plan'));
  document.querySelectorAll('.htBlock-adjastableTableF_inner .wt-empty').forEach(line=>line.classList.remove('wt-empty'));
  const source=read(document,false);
  if(source){
    let data=source;
    const daily=Array.from(document.querySelectorAll('h4.htBlock-box_subTitle')).find(h=>h.textContent.trim()==='日別データ');
    const summary=document.createElement('section');
    summary.id='wt-month-summary';
    summary.innerHTML=`
      <h5 class="htBlock-box_caption"><span data-wt="근무시간 요약">勤務時間サマリー</span> <select class="wt-language" aria-label="언어 / 言語"><option value="ja">日本語</option><option value="ko">한국어</option></select></h5>
<div class="wt-grid"></div>`;
    if(daily) daily.before(summary);
    else document.querySelector('.htBlock-autoNewLineTable')?.after(summary);
    const grid=summary.querySelector('.wt-grid');
    const signed=n=>n==null?'—':(n<0?'-':'')+fmt(n);
    const difference=n=>(n>0?'+':'')+signed(n);
    let plannedEnd=null;
    function panel(title,subtitle,lines){
      const box=document.createElement('div');
      box.className='wt-panel';
      const heading=document.createElement('div');
      heading.className='wt-heading';
      const detail=document.createElement('span');
      detail.textContent=subtitle;
      heading.append(title,detail);
      box.append(heading);
      for(const [name,value,delta,rowClass] of lines){
        const row=document.createElement('div');
        row.className='wt-line';
        if(rowClass)row.classList.add(rowClass);
        const number=document.createElement('b');
        if(value instanceof Node)number.append(value);
        else number.textContent=value;
        if(delta!=null)colorHours(number,delta);
        row.append(name,number);
        box.append(row);
      }
      return box;
    }
    function update(){
      const {credit,actual,remaining}=monthly(data);
      const yesterday=data.total-data.notPast;
      const diff=yesterday-data.target;
      const f=forecast(data,plannedEnd);
      const date=new Date(data.updated ?? source.today);
      const plan=todayPlan(data,plannedEnd);
      const ready=plan.start!=null;
      const shift=plan.shift;
      const leave=data.paidLeave==null?'':wtText('남은 유급휴가')+' '+data.paidLeave+wtText('일');
      const month=panel(wtText('월간'),leave,[
        [wtText('기준 근무시간'),signed(data.monthBase)],
        [wtText('어제까지 기준 근무시간'),fmt(data.target)],
        [wtText('실 근무 시간'),fmt(data.total)],
        [leaveLabel(data),'+'+fmt(credit),null,'wt-credit'],
        [wtText('실제 총 근무시간'),fmt(actual)],
        [wtText('필요 근무시간'),signed(remaining)],
        [wtText('누적 차분')+' ('+fmt(yesterday)+' − '+fmt(data.target)+')',difference(diff),diff]
      ]);
      if(!source.current){grid.replaceChildren(month);return;}
      const today=panel(wtText('오늘'),date.toLocaleDateString(wtLang==='ja'?'ja-JP':'ko-KR',{month:'long',day:'numeric',weekday:'long'}),[
        [wtText('출근 시간'),todayField('start',plan)],
        [wtText(data.actualEnd==null?'예상 퇴근 시간':'퇴근 시간'),todayField('end',plan)],
        [wtText('근무시간 차분'),ready?difference(shift):'—',shift],
        [wtText('예상 누적 차분'),ready?difference(diff+shift):'—',ready?diff+shift:null]
      ]);
      const future=panel(wtText('내일부터'),planCount(f),[
        [wtText('입력한 실 근무 시간'),fmt(f.enteredMinutes)],
        [wtText('월말 예상 실 근무 시간 합계'),fmt(f.total)]
      ]);
      today.classList.add('wt-today');
      future.classList.add('wt-outlook');
      if(f.diff!=null){
        const delta=document.createElement('small');
        delta.textContent=wtText('월 기준 대비')+' '+difference(f.diff);
        colorHours(delta,f.diff);
        future.lastElementChild.append(delta);
      }
      grid.replaceChildren(month,today,future);
      renderToday(plan);
    }
    const total=document.querySelector('.htBlock-normalTable.specific-table td.custom1');
    const cardLink=Array.from(document.links).find(a=>{
      const url=new URL(a.href,location.href);
      return url.origin===location.origin && url.pathname===location.pathname &&
        url.searchParams.get('page_id')==='/working/monthly_individual_working_list_custom' && !url.searchParams.has('action_id');
    })?.href;
    const rows=new Map();
    let todayCells=null;
    for(const row of document.querySelectorAll('.htBlock-adjastableTableF_inner tbody tr')){
      const cell=key=>row.querySelector('td[data-ht-sort-index="'+key+'"]');
      const md=cell('FULL_DATE')?.textContent.match(/\d\d\/\d\d/);
      if(!md)continue;
      const date=source.today.getFullYear()+'/'+md[0];
      if(source.current && md[0]===pad(source.today.getMonth()+1)+'/'+pad(source.today.getDate())){
        todayCells={start:cell('START_TIMERECORD'),end:cell('END_TIMERECORD'),work:cell('CUSTOM_DISPLAY_NAME_1')};
      }
      if(!source.official[date])continue;
      rows.set(date,{arrival:cell('START_TIMERECORD'),departure:cell('END_TIMERECORD'),
        work:cell('CUSTOM_DISPLAY_NAME_1'),schedule:cell('SCHEDULE')});
    }
    let active=null;
    const label=(ko,ja)=>wtLang==='ja'?ja:ko;
    const amount=n=>fmt(n).replace(':','.');
    function showCalculatedWork(cell,minutes){
      const element=control(cell,document.createElement('span'));
      element.textContent=amount(minutes);
    }
    const error=document.createElement('small');
    error.className='wt-error';
    error.setAttribute('role','alert');
    error.style.color='#a32626';
    summary.append(error);
    chrome.storage.local.get('plannedEnd').then(result=>{plannedEnd=result.plannedEnd;update();});
    chrome.storage.local.onChanged.addListener(changes=>{
      if(changes.plannedEnd){plannedEnd=changes.plannedEnd.newValue;active?render(active):update();}
    });
    function saveFailed(){
      error.textContent=label('저장하지 못했습니다. 페이지를 새로고침하세요.','保存できません。ページを更新してください。');
    }
    function send(item,edit){
      error.textContent='';
      wtCall(()=>chrome.runtime.sendMessage({kind:'edit',card:cardLink,date:item.date,edit})).then(result=>{
        if(!result)throw Error();
        render(result);
      }).catch(saveFailed);
    }
    function control(cell,node){
      node.classList.add('wt-virtual');
      if(node.tagName==='SPAN'){
        (cell.querySelector('p') || cell).append(node);
        return node;
      }
      node.title=label('가상 계산 · 공식 기록은 변경되지 않습니다.','仮計算・公式記録は変更されません');
      node.addEventListener('click',e=>e.stopPropagation());
      const line=cell.querySelector('p');
      if(line && !line.textContent.trim())line.classList.add('wt-empty');
      cell.append(node);
      return node;
    }
    function saveToday(next){
      return wtCall(()=>next?chrome.storage.local.set({plannedEnd:next}):chrome.storage.local.remove('plannedEnd'))
        .catch(saveFailed);
    }
    function todayField(key,plan){
      const input=document.createElement('input');
      input.className='wt-virtual wt-today-time';
      input.type='text';
      input.autocomplete='off';
      const title=wtText(key==='start'?'출근 시간':data.actualEnd==null?'예상 퇴근 시간':'퇴근 시간');
      input.setAttribute('aria-label',title);
      bindTodayTime(input,key,data,plan,saveToday);
      input.title=input.disabled?wtText('타임카드 기준'):label('Enter 또는 포커스 이동으로 적용','Enter またはフォーカス移動で反映');
      return input;
    }
    function hasOfficialWork(cell,minutes){
      const line=cell.querySelector('p') || cell;
      line.classList.remove('wt-empty');
      if(minutes==null)return !!line.textContent.trim();
      if(parse(line.textContent)!==minutes)line.textContent=amount(minutes);
      return true;
    }
    function renderToday(plan){
      if(!todayCells)return;
      for(const [key,cell] of Object.entries(todayCells)){
        if(!cell)continue;
        cell.querySelectorAll('.wt-virtual').forEach(el=>el.remove());
        if(key==='work'){
          const info=data.todayWork || source.todayWork;
          if(!info || hasOfficialWork(cell,info.recorded))continue;
          if((plan.editable || data.actualEnd!=null) && plan.start!=null && plan.end!=null){
            const minutes=shiftMinutes(info,{type:info.type,arrival:clock(plan.start),departure:clock(plan.end)});
            if(minutes!=null)showCalculatedWork(cell,minutes);
          }
          continue;
        }
        if(key==='start' && (data.start!=null || source.start!=null)){
          if(source.start==null){
            const stamp=document.createElement('span');
            stamp.textContent=clock(data.start);
            control(cell,stamp).classList.add('wt-confirmed');
            stamp.title=wtText('타임카드 기준');
          }
          continue;
        }
        if(key==='end' && data.actualEnd!=null && source.actualEnd==null){
          const stamp=document.createElement('span');
          stamp.textContent=clock(data.actualEnd);
          control(cell,stamp).classList.add('wt-confirmed');
          stamp.title=wtText('타임카드 기준');
        }
        if(!plan.editable)continue;
        control(cell,todayField(key,plan));
        if(key==='end' && plan.changed){
          const reset=control(cell,document.createElement('button'));
          reset.type='button';
          reset.textContent='↺';
          reset.title=wtText('초기화');
          reset.onclick=()=>saveToday(null);
        }
      }
    }
    function schedule(cell,item,saved){
      const select=document.createElement('select');
      select.setAttribute('aria-label',item.date+' '+label('근무 구분','勤務区分'));
      for(const [key,ko,ja] of [['work','근무','勤務'],['full','휴가','有給'],['am','오전 반차','午前半休'],['pm','오후 반차','午後半休']]){
        select.add(new Option(label(ko,ja),key));
      }
      if(saved.type==='half')select.add(new Option(label('반차 선택','半休選択'),'half'));
      select.value=saved.type;
      select.onchange=()=>send(item,{arrival:saved.arrival,departure:saved.departure,type:select.value});
      control(cell,select);
      if(item.edit){
        const clear=document.createElement('button');
        clear.type='button';
        clear.textContent='↺';
        clear.setAttribute('aria-label',wtText('초기화'));
        clear.onclick=()=>send(item,null);
        control(cell,clear);
      }
    }
    function editor(cell,item,key,saved){
      const full=saved.type==='full';
      const input=document.createElement('input');
      input.type='text';
      input.autocomplete='off';
      input.placeholder='--:--';
      input.value=full?'':saved[key];
      input.disabled=full;
      input.setAttribute('aria-label',item.date+' '+(key==='arrival'?'出勤':'退勤'));
      const prior=input.value;
      const limit=key==='arrival'?1440:2880;
      bindTimeEvents(input,prior,limit,()=>{
        const value=input.value.trim();
        const edit={type:saved.type,arrival:saved.arrival,departure:saved.departure};
        const n=parseTimeInput(value);
        const invalid=(message)=>{
          input.setCustomValidity(message || label('시간과 근무 구분을 확인하세요. 예: 09:30','時刻と勤務区分を確認してください。例：09:30'));
          input.reportValidity();
        };
        if(!Number.isFinite(n))return invalid(timeFormatError());
        if(n>=limit)return invalid();
        edit[key]=clock(n);
        if(edit.arrival && edit.departure && shiftMinutes(item,edit)==null)return invalid();
        saved[key]=edit[key];
        input.value=edit[key];
        paintTime(input,input.value);
        send(item,edit);
        return true;
      });
      control(cell,input);
    }
    // A storage reply can arrive after Tab has moved to the next field.
    function render(snapshot){
      const field=document.activeElement;
      const cell=field?.matches('input.wt-virtual,select.wt-virtual')?field.closest('td'):null;
      const blur=field?.onblur;
      if(cell)field.onblur=null;
      renderSnapshot(snapshot);
      if(!cell)return;
      if(field.isConnected){field.onblur=blur;return;}
      const next=cell.querySelector('input.wt-virtual,select.wt-virtual');
      if(!next || next.disabled)return;
      next.focus({preventScroll:true});
      if(field.tagName==='INPUT' && field.dataset.timeState==='editing'){
        next.value=field.value;
        next.oninput();
        next.setSelectionRange(field.selectionStart,field.selectionEnd);
      }
    }
    function renderSnapshot(snapshot){
      active=snapshot;
      const entries=[...snapshot.missing,...(snapshot.future || [])];
      let adjustment=0;
      for(const [date,cells] of rows){
        const item=entries.find(r=>r.date===date);
        const official=snapshot.official?.[date];
        const saved=item && {...(item.edit || defaultShift(item))};
        const minutes=item?shiftMinutes(item,item.edit):null;
        if(minutes!=null && snapshot.missing.includes(item))adjustment+=minutes-item.recorded;
        for(const [key,cell] of Object.entries(cells)){
          if(!cell)continue;
          cell.querySelectorAll('.wt-virtual').forEach(el=>el.remove());
          cell.querySelector('p.wt-empty')?.classList.remove('wt-empty');
          if(key==='work' && hasOfficialWork(cell,official?.work)){
            cell.classList.remove('wt-plan');
            continue;
          }
          cell.classList.toggle('wt-plan',key!=='work' && !!item && snapshot.future?.includes(item));
          const value=official?.[key];
          const original=source.official[date][key];
          if(value!=null && value!=='' && value!==original){
            const text=document.createElement('span');
            text.textContent=value;
            control(cell,text).classList.add('wt-confirmed');
            text.title=label('최근 조회한 공식 기록','最新の取得記録');
          }
          if(!item)continue;
          if(key==='schedule')schedule(cell,item,saved);
          else if(key==='work'){
            if(minutes!=null && minutes!==item.recorded)
              showCalculatedWork(cell,minutes);
          }else if(!item[key+'Locked'] && !original && !value)editor(cell,item,key,saved);
        }
      }
      data={...snapshot,total:snapshot.total+adjustment};
      const totalValue=total.querySelector('p') || total;
      if(parse(totalValue.textContent)!==data.total)totalValue.textContent=amount(data.total);
      update();

    }
    bindLanguage(summary,()=>active?render(active):update());
    update();
    if(source.current){
      chrome.runtime.onMessage.addListener(message=>{
        if(message.kind==='render' && message.snapshot.card && new URL(message.snapshot.card).pathname===location.pathname)render(message.snapshot);
      });
      const {today,...record}=source;
      record.updated=Date.now();
      render(record);
      wtCall(()=>chrome.runtime.sendMessage({kind:'record',record,card:cardLink})).then(result=>{
        if(!result)throw Error();
        render(result);
      }).catch(()=>{error.textContent=label('팝업과 연결하지 못했습니다. 페이지를 새로고침하세요.','ポップアップと同期できません。ページを更新してください。');});
    }
  }
}
