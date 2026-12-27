// Fake supabase-js for tests: one shared DB per browser via window.__store, presence relayed by the test.
(()=>{
const store=window.__store=window.__store||{};
window.__track=null; window.__remote={};
function jv(r,k){if(k.indexOf('->>')<0)return r[k];const [c,f]=k.split('->>');const o=r[c]||{};return o[f]==null?null:String(o[f]);}
function sub(a,b){if(Array.isArray(b))return Array.isArray(a)&&b.every(x=>a.some(y=>sub(y,x)));if(b&&typeof b==='object')return a&&typeof a==='object'&&Object.keys(b).every(k=>sub(a[k],b[k]));return a===b;}
function q(table){let f={},lk=null,nlk=null,single=false;const xs=[];const rx=v=>new RegExp('^'+v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/%/g,'.*')+'$');const api={
 select(){return api;}, eq(k,v){if(k.indexOf('->>')>0)xs.push(r=>jv(r,k)===v);else f[k]=v;return api;}, like(k,v){lk=new RegExp('^'+v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/%/g,'.*')+'$');return api;}, not(k,op,v){if(op==='like')nlk=rx(v);return api;}, limit(){return api;},
 maybeSingle(){single=true;return api;}, order(){return api;},
 in(k,arr){xs.push(r=>arr.includes(r[k]));return api;}, contains(k,o){xs.push(r=>sub(r[k],o));return api;},
 ilike(k,v){const re=new RegExp('^'+v.replace(/\\([%_\\])/g,'$1').replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/%/g,'.*')+'$','i');xs.push(r=>{const x=jv(r,k);return x!=null&&re.test(x);});return api;},
 upsert(row){ (window.__wpaths=window.__wpaths||[]).push(row.path); if(row.path==='app/owner'&&!window.__isSisi) return Promise.resolve({error:{message:'denied by rule'}});
   store[row.path]={path:row.path,data:JSON.parse(JSON.stringify(row.data))}; window.__writes=(window.__writes||0)+1; return Promise.resolve({error:null});},
 then(res,rej){let out;if(single){if(window.__failRead&&new RegExp(window.__failRead).test(f.path))return Promise.resolve({data:null,error:{message:'network down'}}).then(res,rej);const r=store[f.path];out={data:r?{data:r.data}:null,error:null};}
   else{out={data:Object.values(store).filter(r=>(!lk||lk.test(r.path))&&!(nlk&&nlk.test(r.path))&&xs.every(x=>x(r))),error:null};} return Promise.resolve(out).then(res,rej);}
};return api;}
// Realtime: tabs of the same test browser really talk to each other (BroadcastChannel per channel name),
// so live sync between two players can be tested; window.__rt counts what each channel sent (load checks).
function channel(name,opts){const key=opts&&opts.config&&opts.config.presence&&opts.config.presence.key;
 const pres={sync:[],join:[],leave:[]},bc={};let net=null,own=null;const st={};
 const stat=()=>{const R=window.__rt=window.__rt||{};return R[name]=R[name]||{send:0,track:0,recv:0};};
 const fire=(ev,o)=>pres[ev].forEach(f=>f(o||{}));
 const c={state:'joining',
  on(kind,o,fn){if(kind==='presence')(pres[o.event]||pres.sync).push(fn);if(kind==='broadcast')(bc[o.event]=bc[o.event]||[]).push(fn);return c;},
  subscribe(cb){if(name==='garden-live'||/^live:|^garden-lobby|^co:/.test(name)){if(name==='garden-live'){window.__liveCh=c;window.__myKey=key;}
    net=new BroadcastChannel('rt:'+name);
    net.onmessage=({data:m})=>{if(!m||m.k===key)return;stat().recv++;
      if(m.t==='track'){const nw=!st[m.k];st[m.k]=[m.p];if(nw)fire('join',{key:m.k});fire('sync');}
      else if(m.t==='untrack'){if(st[m.k]){delete st[m.k];fire('leave',{key:m.k});fire('sync');}}
      else if(m.t==='hello'){if(own)net.postMessage({t:'track',k:key,p:own});}
      else if(m.t==='bc')(bc[m.e]||[]).forEach(f=>f({payload:m.p}));};
    setTimeout(()=>{c.state='joined';net.postMessage({t:'hello',k:key});cb('SUBSCRIBED');},50);}return c;},
  send(m){(window.__sent=window.__sent||[]).push(m.payload);stat().send++;if(net)net.postMessage({t:'bc',k:key,e:m.event,p:m.payload});return Promise.resolve('ok');},
  track(p){own=p;window.__track=p;stat().track++;if(net)net.postMessage({t:'track',k:key,p});fire('sync');return Promise.resolve('ok');},
  untrack(){own=null;if(net)net.postMessage({t:'untrack',k:key});return Promise.resolve('ok');},
  presenceState(){const s={};if(own)s[key]=[own];for(const k in st)s[k]=st[k];for(const k in window.__remote)s[k]=[window.__remote[k]];return s;},
  _close(){if(net){try{if(own)net.postMessage({t:'untrack',k:key});net.close();}catch(e){}net=null;}c.state='closed';},
  _sync(){fire('sync');}};return c;}
// players' signals (the `play` function): recorded here instead of sent (funnel steps, votes, ideas)
window.__play={ev:async s=>{(window.__fn=window.__fn||[]).push(...s);return{ok:true};},pl:async s=>{(window.__plSent=window.__plSent||[]).push(...s);return{ok:true};},vote:async(id,o)=>{(window.__votes=window.__votes||[]).push([id,o]);return{ok:true};},
 idea:async t=>{(window.__ideasSent=window.__ideasSent||[]).push(t);return{ok:true};},stats:async()=>window.__playStats||null};
window.supabase={createClient(){return{
 functions:{invoke:async(name,o)=>{(window.__ai=window.__ai||[]).push(o&&o.body);if(window.__aiDelay)await new Promise(r=>setTimeout(r,window.__aiDelay));if(window.__aiReply)return{data:window.__aiReply(o.body),error:null};return{data:null,error:{message:'no function'}};}},auth:{getSession:async()=>({data:{session:window.__session||null}}),onAuthStateChange(cb){window.__authCb=cb;return{data:{subscription:{unsubscribe(){}}}};},
   signInWithOAuth:async(o)=>{window.__oauth=o;return{data:{url:'https://accounts.example/'+o.provider+'?to='+encodeURIComponent(o.options.redirectTo)},error:null};},
   refreshSession:async(o)=>{window.__refresh=o;const se={user:{id:'uid-oauth',email:'o@x'},refresh_token:'rt2'};window.__session=se;setTimeout(()=>window.__authCb&&window.__authCb('SIGNED_IN',se),0);return{data:{session:se},error:null};},
   stopAutoRefresh(){window.__stopped=true;},
   signInWithOtp:async(o)=>{window.__otp=o;if(window.__otpErr)return{error:window.__otpErr};const known=(window.__known||[]).includes(o.email);if(!known&&!(o.options&&o.options.shouldCreateUser))return{error:{message:'Signups not allowed for otp',code:'otp_disabled'}};return{error:null};},verifyOtp:async(o)=>{(window.__vo=window.__vo||[]).push(o);if(o.token_hash){if(o.token_hash===(window.__th||'th-good-123')&&o.type==='email'){const se={user:{id:'uid-link',email:'link@x'}};window.__session=se;setTimeout(()=>window.__authCb&&window.__authCb('SIGNED_IN',se),0);return{data:{session:se},error:null};}return{data:null,error:{message:'Token has expired or is invalid'}};}if(o.token===(window.__code||'123456')&&o.type==='email'){const se={user:{id:'uid-code',email:o.email}};window.__session=se;return{data:{session:se},error:null};}return{data:{},error:{message:'Token has expired or is invalid'}};},signOut:async()=>{},signInWithPassword:async(o)=>{(window.__pwTries=window.__pwTries||[]).push(o.email);const ok=(window.__pw||{})[o.email];if(ok&&ok===o.password){const se={user:{id:'uid-pw',email:o.email}};window.__session=se;return{data:{session:se},error:null};}return{data:{},error:{message:'Invalid login credentials',status:400}};},updateUser:async(o)=>{window.__upd=o;if(o.password&&o.password.length<8)return{data:{},error:{message:'Password should be at least 8 characters.'}};return{data:{user:window.__session&&window.__session.user},error:null};}},
 from:q, rpc:async(n,a)=>window.__rpc&&window.__rpc[n]?window.__rpc[n](a):n==="admin_users"?(window.__users?{data:window.__users,error:null}:{data:null,error:{message:"no fn"}}):({data:n==="garden_count"?(window.__gc??1240):null,error:null}), channel, removeChannel(c){if(c&&c._close)c._close();} };}};
})();
