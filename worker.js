const session=chrome.storage.session;
const origin='https://s3.ta.kingoftime.jp';
function isCard(url){
  return url.origin===origin && url.searchParams.get('page_id')==='/working/monthly_individual_working_list_custom' && !url.searchParams.has('action_id');
}
function sameCard(a,b){
  return a && b && new URL(a).pathname===new URL(b).pathname;
}
// A form submission may display the same timecard without its navigation query.
// Only keep a read-only timecard link, never a submitted action URL.
function cardForPage(sender,link,stored){
  const page=new URL(sender.url);
  if(isCard(page))return page.href;
  if(!/^\/admin\/[a-zA-Z0-9_-]+$/.test(page.pathname))return null;
  for(const candidate of [link,stored]){
    if(sameCard(candidate,page.href) && isCard(new URL(candidate)))return candidate;
  }
  page.search='?page_id=/working/monthly_individual_working_list_custom';
  page.hash='';
  return page.href;
}
function protect(item,edit){
  if(!edit)return null;
  const next={...edit};
  for(const key of ['arrival','departure']){
    if(item[key] || item[key+'Locked'])next[key]=item[key];
  }
  if(item.workLocked)delete next.manual;
  return next;
}
async function sync(message,sender,fromPopup){
  const {snapshot:old,card}=await session.get(['snapshot','card']);
  const url=fromPopup?message.card:cardForPage(sender,message.card,card);
  if(!url || !isCard(new URL(url)))return null;
  let snapshot;
  if(message.kind==='edit'){
    if(!sameCard(card,url) || !sameCard(old?.card,url))return null;
    const row=[...old.missing,...(old.future || [])].find(r=>r.date===message.date);
    if(!row)return null;
    row.edit=protect(row,message.edit);
    snapshot=old;
  }else{
    snapshot={...message.record,card:url};
    if(!message.login && sameCard(old?.card,url)){
      for(const row of [...snapshot.missing,...(snapshot.future || [])]){
        // A plan must never turn into an attendance record when the date passes.
        const previous=snapshot.missing.includes(row)?old.missing:old.future;
        const prior=previous?.find(r=>r.date===row.date);
        if(!prior?.edit)continue;
        const edit={...prior.edit};
        if(row.halfPeriod && row.halfPeriod!==prior.halfPeriod)edit.type=row.halfPeriod;
        for(const key of ['arrival','departure']){
          if(prior[key] && !row[key])edit[key]='';
        }
        row.edit=protect(row,edit);
      }
    }
  }
  await session.set({card:snapshot.card,snapshot});
  const tabs=await chrome.tabs.query({url:origin+'/admin/*'});
  for(const tab of tabs){
    if((!fromPopup && tab.id===sender.tab.id) || !tab.url || !sameCard(tab.url,url))continue;
    chrome.tabs.sendMessage(tab.id,{kind:'render',snapshot},{frameId:0}).catch(()=>{});
  }
  return snapshot;
}
let queue=Promise.resolve();
chrome.runtime.onMessage.addListener((message,sender,reply)=>{
  const fromPopup=sender.url===chrome.runtime.getURL('popup.html');
  if(!fromPopup && (!sender.tab || sender.frameId!==0 || sender.origin!==origin))return;
  const run=async()=>{
    if(message==='clear')return session.clear();
    if(message==='card'){
      if(isCard(new URL(sender.url)))await session.set({card:sender.url});
      return;
    }
    if(message.kind==='record' || message.kind==='edit')return sync(message,sender,fromPopup);
  };
  queue=queue.then(run).then(result=>reply(result),()=>reply(null));
  return true;
});
