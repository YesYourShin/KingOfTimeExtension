'use strict';
const $ = id => document.getElementById(id);
const root = 'https://s3.ta.kingoftime.jp/admin';
const page = '/working/monthly_individual_working_list_custom';
const store = chrome.storage.session;
wtJa['새로고침을 눌러 근무 내역을 조회하세요.']='更新を押して勤務データを取得してください。';
function isCard(link) {
  if (!link) return false;
  const u = new URL(link);
  return u.origin === new URL(root).origin && /^\/admin\/[a-zA-Z0-9_-]+$/.test(u.pathname)
    && u.searchParams.get('page_id') === page && !u.searchParams.has('action_id');
}
let data, busy=false, shift=0, savedEnd=null;
const startInput=$('start');
const endInput=$('end');
function endMessage(ko,ja){return wtLang==='ja'?ja:ko}
const dayKey=()=>new Date().toDateString();
function saveEnd(next){
  savedEnd=next;
  return savedEnd ? chrome.storage.local.set({plannedEnd:savedEnd}) : chrome.storage.local.remove('plannedEnd');
}
function resetEnd(){
  saveEnd(null);
  endInput.setCustomValidity('');
  if(data)draw();
}
$('resetEnd').onclick=resetEnd;
function rollover(){
  const now=new Date();
  const midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  setTimeout(()=>{
    endInput.blur();
    resetEnd();
    rollover();
  },midnight-now+50);
}
function showEnd(plan){
  shift=plan.shift;
  $('resetEnd').disabled=!plan.changed;
  $('resetEnd').title=wtText('초기화');
  const save=next=>{saveEnd(next);draw(true);};
  bindTodayTime(startInput,'start',data,plan,save);
  bindTodayTime(endInput,'end',data,plan,save);
  $('endLabel').textContent=data.actualEnd!=null?endMessage('퇴근 시간','退勤時刻'):wtText('예상 퇴근 시간');
  const delta=$('endDelta');
  delta.hidden=shift===0;
  delta.classList.toggle('early',shift<0);
  delta.textContent=shift?(shift>0?'+':'-')+fmt(shift):'';
}
function snapshotOf(record){
  const {today,...snapshot}=record;
  return snapshot;
}
function showMissing(adjustment,keepRows){
  const rows=data.missing || [];
  $('missing').hidden=$('missingLink').hidden=!rows.length;
  if(!rows.length)return;
  $('missingLink').textContent=$('missingTitle').textContent=endMessage('근무 기록 미입력 '+rows.length+'건','勤務記録の未入力 '+rows.length+'件');
  const count=rows.filter(r=>shiftMinutes(r,r.edit)!=null).length;
  $('manualSum').textContent=endMessage(count+'건 반영','反映済み '+count+'件')+' · '+(adjustment<0?'−':'+')+fmt(adjustment);
  $('missingHint').textContent=endMessage('Enter 또는 포커스 이동 · 휴가 8시간 / 반차 +4시간 · 가상 계산','Enter またはフォーカス移動 · 有給8時間 / 半休 +4時間 · 仮計算');
  if(!keepRows)showRows($('missingRows'),rows,false);
}
function showFuture(f,actual,keepRows){
  $('future').hidden=!data.future?.length;
  if($('future').hidden)return;
  const signed=n=>(n<0?'−':n>0?'+':'')+fmt(n);
  $('futureCount').textContent=planCount(f);
  $('enteredMinutes').textContent=fmt(f.enteredMinutes);
  $('forecastCalc').textContent=fmt(actual)+' + '+fmt(f.today+f.future);
  $('forecastTotal').textContent=fmt(f.total);
  $('forecastDiffCalc').textContent=f.diff==null?'—':fmt(f.total)+' − '+fmt(data.monthBase);
  $('forecastDiff').textContent=f.diff==null?'—':signed(f.diff);
  colorHours($('forecastDiff'),f.diff);
  const hint=$('futureHint');
  hint.hidden=!f.credited;
  hint.textContent=f.credited?endMessage('이미 반영된 '+fmt(f.credited)+' 제외','反映済み '+fmt(f.credited)+' を除外'):'';
  if(!keepRows)showRows($('futureRows'),data.future,true);
}
function showRows(container,rows,future){
  const labels=wtLang==='ja'?['日付','出勤','退勤','区分','反映時間']:['날짜','출근','퇴근','구분','반영 시간'];
  const header=document.createElement('div');
  header.className='shiftHead';
  for(const text of labels){
    const label=document.createElement('span');
    label.textContent=text;
    header.append(label);
  }
  container.replaceChildren(header,...rows.map(item=>{
    const row=document.createElement('div');
    row.className='shiftRow';
    const date=item.date.slice(5);
    const defaults=defaultShift(item);
    let saved=item.edit?.type==='half'?{...item.edit,type:item.halfPeriod || 'half'}:item.edit || defaults;
    const reason=item.arrival ? (item.departure?endMessage('실근무 누락','実働なし'):endMessage('퇴근 누락','退勤なし'))
      : item.departure?endMessage('출근 누락','出勤なし'):endMessage('출퇴근 누락','出退勤なし');
    const day=document.createElement('b');
    day.textContent=date;
    const note=document.createElement('small');
    note.textContent=future?new Date(item.date.replaceAll('/','-')+'T12:00:00').toLocaleDateString(wtLang==='ja'?'ja-JP':'ko-KR',{weekday:'long'}):reason;
    day.append(note);
    function field(key,index){
      const input=document.createElement('input');
      input.setAttribute('aria-label',date+' '+labels[index]);
      input.placeholder='--:--';
      input.autocomplete='off';
      input.value=saved[key];
      bindField(input,key);
      return input;
    }
    function bindField(input,key){
      bindTimeEvents(input,saved[key],key==='arrival'?1440:2880,blur=>commit(blur,input),()=>{
        arrival.setCustomValidity('');
        departure.setCustomValidity('');
        if(arrival.value===saved.arrival && departure.value===saved.departure)return updateMark();
        row.classList.remove('applied');
        mark.textContent=endMessage('입력 중','編集中');
        reset.disabled=false;
      },()=>draw());
    }
    const arrival=field('arrival',1),departure=field('departure',2);
    const type=document.createElement('select');
    type.setAttribute('aria-label',date+' '+labels[3]);
    type.add(new Option(endMessage('근무','勤務'),'work'));
    type.add(new Option(endMessage('휴가','有給'),'full'));
    type.add(new Option(endMessage('오전 반차','午前半休'),'am'));
    type.add(new Option(endMessage('오후 반차','午後半休'),'pm'));
    if(saved.type==='half'){
      const pending=new Option(endMessage('반차 선택','半休選択'),'half');
      pending.disabled=true;
      type.add(pending);
    }
    type.value=saved.type;
    type.onchange=()=>{
      if(saved.type==='full'){
        apply({...saved,type:type.value});
      }else if(!commit())type.value=saved.type;
    };
    const status=document.createElement('div');
    const mark=document.createElement('b');
    const reset=document.createElement('button');
    reset.type='button';
    reset.textContent=wtText('초기화');
    reset.onclick=()=>apply(null);
    status.append(mark,reset);
    if(item.arrival && item.departure && !item.edit){
      reset.textContent=endMessage('반영','反映');
      reset.onclick=()=>commit();
    }
    row.append(day,arrival,departure,type,status);
    const full=type.value==='full';
    arrival.disabled=full || !!item.arrival || item.arrivalLocked===true;
    departure.disabled=full || !!item.departure || item.departureLocked===true;
    function updateMark(){
      const minutes=shiftMinutes(item,item.edit);
      reset.disabled=!item.edit && !(item.arrival && item.departure);
      row.classList.toggle('applied',minutes!=null);
      mark.textContent=minutes!=null?'✓ '+fmt(minutes):future && !item.edit?endMessage('기본 8h','既定 8h'):endMessage('미반영','未反映');
    }
    updateMark();
    if(type.value==='am')row.title=endMessage('13:30부터 근무 인정 · 유급 4시간','13:30以降の勤務 ＋ 有給4時間');
    if(type.value==='pm')row.title=endMessage('12:30까지 근무 인정 · 유급 4시간','12:30までの勤務 ＋ 有給4時間');
    if(type.value==='work'){
      const rest=item.rest ?? 60;
      row.title=endMessage('휴게 시간 ','休憩 ')+fmt(rest);
    }
    function apply(edit,blur=false){
      if(busy)return false;
      item.edit=edit;
      if(data.card)chrome.runtime.sendMessage({kind:'edit',card:data.card,date:item.date,edit}).then(result=>{
        if(!result)throw Error();
      }).catch(()=>{
        setMessage('status',endMessage('입력값을 저장하지 못했습니다.','入力内容を保存できませんでした。'));
      });
      if(blur){
        // Keep the next click or Tab target in the DOM during focus transfer.
        saved=edit;
        arrival.value=edit.arrival;
        departure.value=edit.departure;
        bindField(arrival,'arrival');
        bindField(departure,'departure');
        updateMark();
      }
      draw(blur);
      return true;
    }
    function commit(blur=false,source){
      const edit={type:type.value,arrival:saved.arrival,departure:saved.departure};
      if(type.value==='half'){type.focus();return false;}
      if(type.value==='full')return apply(edit);
      for(const [key,input] of [['arrival',arrival],['departure',departure]]){
        const value=input.value.trim();
        input.setCustomValidity('');
        if(!value && input!==source){edit[key]='';continue;}
        const n=parseTimeInput(value);
        if(!Number.isFinite(n) || n>=(key==='arrival'?1440:2880)){
          input.setCustomValidity(!Number.isFinite(n)?timeFormatError():endMessage('시각 범위를 확인하세요.','時刻の範囲を確認してください。'));
          input.reportValidity();
          return false;
        }
        edit[key]=clock(n);
      }
      if(edit.arrival && edit.departure && shiftMinutes(item,edit)==null){
        departure.setCustomValidity(endMessage('휴게 시간을 제외한 근무시간이 양수여야 합니다. 야간 퇴근은 25:00처럼 입력하세요.','休憩を除く実働が正になるように入力してください。翌日退勤は25:00等で入力します。'));
        if(departure.disabled){setMessage('status',endMessage('출근 시각과 근무 구분을 확인하세요.','出勤時刻と勤務区分を確認してください。'));}else departure.reportValidity();
        return false;
      }
      setMessage('status','');
      if(!apply(edit,blur))return false;
      if(blur)return true;
      if(!edit.arrival || !edit.departure){
        const fields=container.children[rows.indexOf(item)+1].querySelectorAll('input');
        fields[edit.arrival?1:0]?.focus();
      }
      return true;
    }
    return row;
  }));
}
function draw(keepRows=false){
  const {today,target}=data;
  const plan=todayPlan(data,savedEnd);
  // Older session snapshots included optional holiday rows.
  if(data.future?.some(row=>row.optional))data.future=data.future.filter(row=>!row.optional);
  // Replace each day's existing credit, keeping the official total unchanged.
  const adjustment=(data.missing || []).reduce((sum,r)=>sum+(shiftMinutes(r,r.edit) ?? r.recorded)-r.recorded,0);
  const total=data.total+adjustment;
  showMissing(adjustment,keepRows);
  const at=new Date(data.updated);
  $('updated').textContent=wtText('마지막 새로고침')+' · '+at.getFullYear()+'.'+pad(at.getMonth()+1)+'.'+pad(at.getDate())+' '+pad(at.getHours())+':'+pad(at.getMinutes())+':'+pad(at.getSeconds());
  $('date').textContent=today.toLocaleDateString(wtLang==='ja'?'ja-JP':'ko-KR',{month:'long',day:'numeric',weekday:'long'});
  const f=forecast({...data,total},savedEnd);
  const remainingDays=data.remainingDays-f.daysOff;
  $('remainingDays').textContent=endMessage('남은 근무일 '+remainingDays+'일','残り出勤日数 '+remainingDays+'日');
  $('remainingDays').title=endMessage('이번 달 퇴근 전 오늘 포함 · 휴일과 전일 휴가 제외 · 반차는 1일','今月の退勤前の本日を含む。休日・全休を除き、半休は1日として集計');
  showEnd(plan);
  const yesterday=total-(data.notPast||0);
  $('monthBase').textContent=data.monthBase===null?'—':fmt(data.monthBase);
  const {credit,actual,remaining}=monthly({...data,total});
  showFuture(f,actual,keepRows);
  $('paidLeave').textContent=data.paidLeave==null?'—':data.paidLeave+wtText('일');
  $('targetHours').textContent=fmt(target);
  $('targetCalc').textContent=(target/480)+wtText('일')+' × 8:00';
  $('beforeCredit').textContent=fmt(total);
  $('monthActual').textContent=fmt(actual);
  $('leaveCount').textContent=leaveLabel(data);
  $('credit').textContent='+'+fmt(credit);
  $('monthRequired').textContent=remaining===null?'—':(remaining<0?'-':'')+fmt(remaining);
  const diff=yesterday-target;
  const signed=n=>(n<0?'-':n>0?'+':'')+fmt(n);
  colorHours($('balance'),diff);
  $('balance').textContent=signed(diff);
  $('monthActualCalc').textContent=fmt(total)+' + '+fmt(credit);
  $('monthRequiredCalc').textContent=remaining==null?'—':fmt(data.monthBase)+' − '+fmt(actual);
  $('balanceCalc').textContent=fmt(yesterday)+' − '+fmt(target);
  const ready=plan.start!=null;

  $('todayDelta').textContent=ready?signed(shift):'—';
  $('projectedCalc').textContent=ready?signed(diff)+(shift<0?' − ':' + ')+fmt(shift):'—';
  $('projected').textContent=ready?signed(diff+shift):'—';
  colorHours($('todayDelta'),ready?shift:0);
  colorHours($('projected'),ready?diff+shift:0);
}
function updateHeader(){
  $('brand').disabled=!data;
  $('brand').title=data?wtText('타임카드 열기 ↗'):'';
  $('brand').setAttribute('aria-label',data?'KING OF TIME 勤怠管理 · '+$('brand').title:'KING OF TIME 勤怠管理');
  $('loginFooter').hidden=!!data;
  $('logout').hidden=!data;
}
function view(message=''){
  $('login').hidden=!!data;
  $('dashboard').hidden=!data;
  updateHeader();
  setMessage('status',message);
  if(data) draw();
}
async function request(url, options={}){
  const r=await fetch(url,{credentials:'include',cache:'no-store',signal:AbortSignal.timeout(12000),...options});
  if(r.status===401 && isCard(url))return {expired:true};
  if(!r.ok || new URL(r.url).origin!==new URL(root).origin) throw Error('공식 로그인 페이지에서 인증을 확인해 주세요.');
  const template=document.createElement('template');
  template.innerHTML=await r.text();
  return {doc:template.content,url:r.url};
}
function expired(result){
  return result.expired || !!result.doc.querySelector('#login_password') ||
    /セッションが無効です|セッションが切れました/.test(result.doc.textContent);
}

// Let the official page perform its own browser navigation, including JS redirects.
async function recoverCard(){
  setMessage('refresh','세션 복구 중…');
  const tab=await chrome.tabs.create({url:'about:blank',active:false});
  let timer,settle,onUpdate;
  const close=()=>chrome.tabs.get(tab.id).then(t=>{
    if(!t.active && (!t.url || t.url==='about:blank' || t.url.startsWith(root)))
      return chrome.tabs.remove(tab.id);
  }).catch(()=>{});
  window.addEventListener('pagehide',close,{once:true});
  try{
    return await new Promise((resolve,reject)=>{
      timer=setTimeout(()=>reject(Error('세션 복구 시간이 초과됐습니다. 다시 시도해 주세요.')),12000);
      onUpdate=(id,change,current)=>{
        if(id!==tab.id)return;
        if(change.status==='loading'||change.url)clearTimeout(settle);
        if(change.status!=='complete'||current.url==='about:blank')return;
        if(isCard(current.url))resolve(current.url);
        else settle=setTimeout(()=>resolve(null),2200);
      };
      chrome.tabs.onUpdated.addListener(onUpdate);
      chrome.tabs.update(tab.id,{url:root}).catch(reject);
    });
  }finally{
    clearTimeout(timer);
    clearTimeout(settle);
    chrome.tabs.onUpdated.removeListener(onUpdate);
    window.removeEventListener('pagehide',close);
    await close();
  }
}
async function load(mode='read'){
  if(busy)return;
  busy=true;
  const refresh=$('refresh');

  refresh.setAttribute('aria-live','polite');
  if(mode!=='open')setMessage('refresh',mode==='login'?'로그인 중…':mode==='logout'?'로그아웃 중…':'조회 중…');
  $('refresh').disabled=$('submit').disabled=$('logout').disabled=true;
  setMessage('status','');
  try{
    let {card,snapshot}=await store.get(['card','snapshot']);
    if(mode==='logout'){
      if(!isCard(card)) throw Error('공식 페이지에서 로그아웃을 확인해 주세요.');
      const out=new URL(card);
      out.search='?page_id=/login/do_logout';
      const result=await request(out.href);
      if(!result.doc.querySelector('#login_password')) throw Error('공식 페이지에서 로그아웃 완료 여부를 확인해 주세요.');
      await saveEnd(null);await store.clear();await store.set({signedOut:true});
      data=null;view('로그아웃했습니다.');return;
    }
    let result;
    if(mode==='login'){
      const {doc}=await request(root);
      const form=doc.querySelector('form[name="FormName"]');
      if(form?.getAttribute('action')!==root || !form.querySelector('#login_password') || !form.querySelector('#action_01')){
        if(read(doc)) result={doc,url:root};
        else throw Error('공식 페이지에서 로그인해 주세요.');
      }else{
        const body=new URLSearchParams();
        for(const field of form.querySelectorAll('input[name]')){
          if(field.id==='login_id') body.append(field.name,$('user').value.trim());
          else if(field.id==='login_password') body.append(field.name,$('pass').value);
          else if(field.type==='hidden'||field.id==='action_01') body.append(field.name,field.value);
        }
        $('pass').value='';
        result=await request(root,{method:'POST',body});
      }
    }else{
      if(!isCard(card)){
        const tabs=await chrome.tabs.query({url:root+'/*'});
        if(!(await store.get('signedOut')).signedOut)card=tabs.find(t=>isCard(t.url))?.url;
      }
      if(!isCard(card)){data=null;view();return;}
      if(mode==='open'){
        const cached=snapshot?.card===card && Number.isFinite(snapshot.updated)
          && Number.isInteger(snapshot.remainingDays) && Number.isFinite(snapshot.notPast)
          && Number.isInteger(snapshot.fullDays) && Number.isInteger(snapshot.halfDays);
        if(!cached){
          setMessage('status','새로고침을 눌러 근무 내역을 조회하세요.');
          return;
        }
        const today=new Date(snapshot.updated);
        if(today.toDateString()===dayKey()){
          data={...snapshot,today,missing:snapshot.missing?.filter(r=>typeof r.arrival==='string')};
          view(snapshot.future?'':endMessage('미래 일정 확인을 위해 새로고침을 눌러 주세요.','今後の予定を確認するには更新を押してください。'));
          return;
        }
        setMessage('refresh','조회 중…');
      }
      result=await request(card);
      if(expired(result)){
        data=null;
        $('dashboard').hidden=true;
        $('login').hidden=true;
        updateHeader();
        setMessage('status','KING OF TIME에서 로그인 상태를 확인하고 있습니다.');
        await store.remove('snapshot');
        const next=await recoverCard();
        result=next ? await request(next) : null;
        if(!result || expired(result)){
          await store.remove(['card','snapshot']);
          view('자동 복구가 되지 않았습니다. 다시 로그인해 주세요.');
          return;
        }
      }
    }
    data=read(result.doc);
    if(!data){
      await store.remove(['card','snapshot']);
      view(mode==='login'?'로그인을 확인하지 못했습니다. 추가 인증은 공식 로그인 페이지에서 진행해 주세요.':'세션이 만료되었거나 타임카드를 찾지 못했습니다.');
      return;
    }
    data.updated=Date.now();
    await store.remove('signedOut');
    if(isCard(result.url)){
      data.card=result.url;
      const merged=await chrome.runtime.sendMessage({kind:'record',record:snapshotOf(data),card:data.card,login:mode==='login'});
      if(!merged)throw Error();
      data.missing=merged.missing;
      data.future=merged.future;
    }
    $('login').reset();
    view();
  }catch(e){
    view([data?'이전 조회값입니다. ':'',Object.hasOwn(wtJa,e.message)?e.message:'연결 실패. 공식 페이지에서 타임카드를 확인해 주세요.']);
  }finally{
    $('pass').value='';
    busy=false;
    setMessage('refresh','새로고침 ↻');
    $('refresh').disabled=$('submit').disabled=$('logout').disabled=false;
  }
}
$('login').onsubmit=e=>{e.preventDefault();load('login');};
$('refresh').onclick=()=>load();
$('logout').onclick=()=>load('logout');
function isLoginPage(link){
  if(!link)return false;
  const url=new URL(link);
  if(url.origin!==new URL(root).origin || !/^\/admin\/?$/.test(url.pathname))return false;
  const pageId=url.searchParams.get('page_id');
  return !pageId || pageId==='/login/login_form' || pageId==='/login/saml_login';
}
$('brand').onclick=$('official').onclick=async event=>{
  const button=event.currentTarget;
  button.disabled=true;
  try {
    const openingCard=button.id==='brand';
    const [{card},current,tabs]=await Promise.all([
      store.get('card'),chrome.windows.getCurrent(),
      chrome.tabs.query({url:root+'*',windowType:'normal'})
    ]);
    const target=openingCard && isCard(card)?card:root;
    const matches=tabs.filter(t=>openingCard?isCard(t.url):isLoginPage(t.url));
    const existing=matches.find(t=>t.url===target && t.windowId===current.id)
      || (openingCard && matches.find(t=>t.url===target))
      || matches.find(t=>t.windowId===current.id) || matches[0];
    if (existing) {
      await Promise.all([
        chrome.tabs.update(existing.id,{active:true}),
        chrome.windows.update(existing.windowId,{focused:true})
      ]);
    } else {
      await chrome.tabs.create({url:target,active:true});
    }
    window.close();
  } catch {
    setMessage('status',data?'타임카드를 열지 못했습니다. 다시 시도해 주세요.':'로그인 페이지를 열지 못했습니다. 다시 시도해 주세요.');
  } finally {
    button.disabled=button.id==='brand' && !data;
  }
};
const messages=new Map();
function setMessage(id,keys){
  messages.set(id,keys);
  $(id).textContent=[].concat(keys).map(wtText).join('');
}
setMessage('refresh','새로고침 ↻');
setMessage('official','공식 로그인 페이지 열기 ↗');
setMessage('status','근무 내역 확인 중…');
bindLanguage(document.documentElement,()=>{
  for(const [id,keys] of messages)setMessage(id,keys);
  updateHeader();
  if(data)draw();
}).then(async()=>{
  const {plannedEnd}=await chrome.storage.local.get('plannedEnd');
  if(plannedEnd?.date===dayKey() && (Number.isInteger(plannedEnd.minutes) || Number.isInteger(plannedEnd.start)))savedEnd=plannedEnd;
  else if(plannedEnd)await saveEnd(null);
  rollover();
  load('open');
});

chrome.storage.session.onChanged.addListener(changes=>{
  if(busy || !changes.snapshot)return;
  const next=changes.snapshot.newValue;
  if(!next){data=null;view();return;}
  if(data?.card && data.card!==next.card && new URL(data.card).pathname!==new URL(next.card).pathname){
    data=null;
    view();
    return;
  }
  if(data?.updated===next.updated && JSON.stringify(data.missing)===JSON.stringify(next.missing)
    && JSON.stringify(data.future)===JSON.stringify(next.future))return;
  data={...next,today:new Date(next.updated)};
  view();
});

chrome.storage.local.onChanged.addListener(changes=>{
  if(!changes.plannedEnd)return;
  const next=changes.plannedEnd.newValue ?? null;
  if(JSON.stringify(savedEnd)===JSON.stringify(next))return;
  savedEnd=next;
  if(data)draw(true);
});
