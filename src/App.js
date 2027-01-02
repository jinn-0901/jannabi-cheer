import React,{useEffect,useMemo,useRef,useState} from "react";
import {onAuthStateChanged,signInWithEmailAndPassword,signOut} from "firebase/auth";
import {collection,doc,onSnapshot,serverTimestamp,setDoc} from "firebase/firestore";
import {auth,db} from "./firebase";
import "./styles.css";
const rows=[
["로켓트","로켓트","2014"],
["봉춤을 추네","봉춤을 추네","2014"],
["사랑하긴 했었나요 스쳐가는 인연이었나요 짧지않은 우리 함께했던 시간들이 자꾸 내 마음을 가둬두네","봉춤을 추네","2014"],
["November Rain","November Rain","2014"],
["November Rain (Inst.)","November Rain","2014"],
["Baby Maybe","See Your Eyes","2014"],
["See Your Eyes","See Your Eyes","2014"],
["너 같아","See Your Eyes","2014"],
["누구나 겨울이 오면 (With 이기림)","See Your Eyes","2014"],
["See Your Eyes (Acoustic Ver.)","See Your Eyes","2014"],
["파라다이스","식샤를 합시다 2 OST Part 4","2015"],
["파라다이스 (Inst.)","식샤를 합시다 2 OST Part 4","2015"],
["알록달록","구여친클럽 OST Part.1","2015"],
["알록달록 (Inst.)","구여친클럽 OST Part.1","2015"],
["Cuckoo","두번째 스무살 OST Part.7","2015"],
["Cuckoo (Inst.)","두번째 스무살 OST Part.7","2015"],
["Goodnight (Intro)","MONKEY HOTEL","2016"],
["뜨거운 여름밤은 가고 남은 건 볼품없지만","MONKEY HOTEL","2016"],
["Surprise!","MONKEY HOTEL","2016"],
["Wish","MONKEY HOTEL","2016"],
["The Secret Of Hard Rock","MONKEY HOTEL","2016"],
["HONG KONG","MONKEY HOTEL","2016"],
["꿈나라 별나라","MONKEY HOTEL","2016"],
["JUNGLE","MONKEY HOTEL","2016"],
["MONKEY HOTEL (Finale)","MONKEY HOTEL","2016"],
["왕눈이 왈츠 (Bonus Track)","MONKEY HOTEL","2016"],
["얼마나 좋아","디어 마이 프렌즈 OST Part.2","2016"],
["Beautiful","디어 마이 프렌즈 OST Part.2","2016"],
["Beautiful (Eng Ver.)","디어 마이 프렌즈 OST Part.2","2016"],
["She (Hidden Track No.V 1월 선정곡)","She","2017"],
["Good Boy Twist","Good Boy Twist","2018"],
["Made In Christmas (feat. 이수현)","Made In Christmas","2018"],
["나의 기쁨 나의 노래 (Intro)","전설","2019"],
["투게더!","전설","2019"],
["조이풀 조이풀","전설","2019"],
["거울","전설","2019"],
["우리 애는요","전설","2019"],
["DOLMARO","전설","2019"],
["전설","전설","2019"],
["주저하는 연인들을 위해","전설","2019"],
["신나는 잠","전설","2019"],
["나쁜 꿈","전설","2019"],
["새 어둠 새 눈","전설","2019"],
["꿈과 책과 힘과 벽","전설","2019"],
["처음 만날때처럼","처음 만날때처럼","2019"],
["나는 볼 수 없던 이야기","로맨스는 별책부록 OST Part.1","2019"],
["나는 볼 수 없던 이야기 (Inst.)","로맨스는 별책부록 OST Part.1","2019"],
["가을밤에 든 생각","잔나비 소곡집 l","2020"],
["한걸음","잔나비 소곡집 l","2020"],
["그 밤 그 밤","잔나비 소곡집 l","2020"],
["늙은 개","잔나비 소곡집 l","2020"],
["작전명 청-춘!","잔나비 소곡집 l","2020"],
["환상의 나라","환상의 나라","2021"],
["용맹한 발걸음이여","환상의 나라","2021"],
["비틀 파워!","환상의 나라","2021"],
["고백극장","환상의 나라","2021"],
["로맨스의 왕","환상의 나라","2021"],
["페어웰 투 암스! + 요람 송가","환상의 나라","2021"],
["소년 클레이 피전","환상의 나라","2021"],
["누구를 위한 노래였던가","환상의 나라","2021"],
["밤의 공원","환상의 나라","2021"],
["외딴섬 로맨틱","환상의 나라","2021"],
["블루버드, 스프레드 유어 윙스!","환상의 나라","2021"],
["굿바이 환상의 나라","환상의 나라","2021"],
["컴백홈","환상의 나라","2021"],
["소란한 밤을 지나","러브 스포일러 OST","2021"],
["소란한 밤을 지나 (Inst.)","러브 스포일러 OST","2021"],
["한밤의 뮤직","한밤의 뮤직 (노브레인25주년 Part.2)","2021"],
["LOOK AT YOU!","도포자락 휘날리며 OST","2022"],
["레이디버드","잔나비 소곡집 ll : 초록을거머쥔우리는","2022"],
["초록을거머쥔우리는","잔나비 소곡집 ll : 초록을거머쥔우리는","2022"],
["여름가을겨울 봄.","잔나비 소곡집 ll : 초록을거머쥔우리는","2022"],
["슬픔이여안녕","잔나비 소곡집 ll : 초록을거머쥔우리는","2022"],
["행운을 빌어요","Twenty Plenty","2023"],
["pony","pony","2023"],
["pony (sketch ver.)","pony","2023"],
["아름다운 꿈","아름다운 꿈","2025"],
["뮤직","사운드 오브 뮤직 pt.1","2025"],
["FLASH","사운드 오브 뮤직 pt.1","2025"],
["아윌다이포유♥x3","사운드 오브 뮤직 pt.1","2025"],
["사랑의이름으로! (feat. 카리나 of aespa)","사운드 오브 뮤직 pt.1","2025"],
["옥상에서 혼자 노을을 봤음","사운드 오브 뮤직 pt.1","2025"],
["Juno! 무지개 좌표를 알려줘!","사운드 오브 뮤직 pt.1","2025"],
["모든 소년 소녀들1 : 버드맨","사운드 오브 뮤직 pt.1","2025"],
["모든 소년 소녀들2 : 무지개","사운드 오브 뮤직 pt.1","2025"],
["사람들은 다 그래 맛있는 걸 먹을 때와 여름의 바닷가에서는","사옵뮤 외전: 여름방학 에디션!","2025"],
["선샤인코메디클럽","사옵뮤 외전: 여름방학 에디션!","2025"],
["어스","사운드 오브 뮤직 pt.2 : LIFE","2025"],
["애프터스쿨 액티비티","사운드 오브 뮤직 pt.2 : LIFE","2025"],
["첫사랑은 안녕히-","사운드 오브 뮤직 pt.2 : LIFE","2025"],
["오 뉴욕시티","사운드 오브 뮤직 pt.2 : LIFE","2025"],
["잭 케루악 (feat. 양희은)","사운드 오브 뮤직 pt.2 : LIFE","2025"],
["마더 (feat. 이수현)","사운드 오브 뮤직 pt.2 : LIFE","2025"],
["산사람","사운드 오브 뮤직 pt.2 : LIFE","2025"],
["여름에 관한 무용담 I","사운드 오브 뮤직 pt.2 : LIFE","2025"],
["여름밤 차력쇼를 위한 TV광고 : 스웨트 앤 스타더스트 (skit)","사운드 오브 뮤직 pt.2 : LIFE","2025"],
["미아의 추억과 유니버스","사운드 오브 뮤직 pt.2 : LIFE","2025"],
["모든 소년 소녀들3 : 글로리","사운드 오브 뮤직 pt.2 : LIFE","2025"],
["사운드 오브 뮤직","사운드 오브 뮤직 pt.2 : LIFE","2025"],
["What’s up","라이브 커버","2017"]
].map((r,i)=>({id:String(i),title:r[0],album:r[1],year:r[2]})).filter(r=>!/(?:^|[ (])inst\.?\b|eng\s*ver\.?|acoustic(?:\s*ver)?\.?/i.test(r.title));
const heroLines=[
 {text:"나는 읽기 쉬운 마음이야",song:"주저하는 연인들을 위해"},
 {text:"우리 둘만의 비밀을 새겨요",song:"주저하는 연인들을 위해"},
 {text:"뜨거운 여름밤은 가고",song:"뜨거운 여름밤은 가고 남은 건 볼품없지만"},
 {text:"남은 건 볼품없지만",song:"뜨거운 여름밤은 가고 남은 건 볼품없지만"},
 {text:"오월 하늘엔 휘파람이 분대요",song:"초록을거머쥔우리는"},
 {text:"초록을 거머쥐고",song:"초록을거머쥔우리는"}
];

const getId=v=>{
 const value=String(v??"").trim();
 if(!value)return "";
 if(/^[\w-]{11}$/.test(value))return value;
 try{
  const u=new URL(value.startsWith("www.")?"https://"+value:value);
  const host=u.hostname.toLowerCase().replace(/^www\./,"").replace(/^m\./,"");
  if(host==="youtu.be")return u.pathname.split("/").filter(Boolean)[0]||"";
  if(host==="youtube.com"||host==="music.youtube.com"){
   const parts=u.pathname.split("/").filter(Boolean);
   if(u.pathname==="/watch")return u.searchParams.get("v")||"";
   if(["shorts","embed","live","v"].includes(parts[0]))return parts[1]||"";
  }
 }catch{}
 return "";
};
const time=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
function App(){
 const adminPath=window.location.pathname.replace(/\/+$/,"").endsWith("/admin");
 return adminPath?<AdminPage/>:<ArchiveApp/>;
}
function AdminPage(){
 const [user,setUser]=useState(null),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 useEffect(()=>onAuthStateChanged(auth,setUser),[]);
 const login=async e=>{e.preventDefault();setBusy(true);setError("");try{await signInWithEmailAndPassword(auth,email.trim(),password)}catch(err){setError("로그인에 실패했어요. 이메일과 비밀번호를 확인해 주세요.")}finally{setBusy(false)}};
 if(user)return <ArchiveApp isAdmin={true} user={user}/>;
 return <main className="admin-login"><form onSubmit={login}><p className="kicker">JANNABI CHEER ARCHIVE</p><h1>관리자 로그인</h1><label>이메일</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="username"/><label>비밀번호</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/>{error&&<p className="admin-error">{error}</p>}<button disabled={busy}>{busy?"로그인 중…":"로그인"}</button><a href="/jannabi-cheer/">아카이브로 돌아가기</a></form></main>;
}
function ArchiveApp({isAdmin=false,user=null}){
 const [data,setData]=useState({}),[selected,setSelected]=useState("0"),[q,setQ]=useState(""),[filter,setFilter]=useState("전체"),[url,setUrl]=useState(""),[lyricText,setLyricText]=useState(""),[lyricTranslation,setLyricTranslation]=useState(""),[lyricCheer,setLyricCheer]=useState(false),[editingLyricId,setEditingLyricId]=useState(null),[editLyricText,setEditLyricText]=useState(""),[editLyricTranslation,setEditLyricTranslation]=useState(""),[editLyricAt,setEditLyricAt]=useState(""),[editLyricCheer,setEditLyricCheer]=useState(false),[now,setNow]=useState(0),[heroIndex,setHeroIndex]=useState(0);
 const player=useRef(null),host=useRef(null),timer=useRef(null),lyricsList=useRef(null),song=rows.find(x=>x.id===selected)||rows[0],entry=data[selected]||{video:"",lyrics:[]},vid=getId(entry.video),rangeStart=Number.isFinite(Number(entry.rangeStart))&&entry.rangeStart!==null?Math.max(0,Number(entry.rangeStart)):null,rangeEnd=Number.isFinite(Number(entry.rangeEnd))&&entry.rangeEnd!==null?Math.max(0,Number(entry.rangeEnd)):null,rangeActive=rangeStart!==null&&rangeEnd!==null&&rangeEnd>rangeStart,lyrics=(Array.isArray(entry.lyrics)?entry.lyrics:[]).filter(x=>!rangeActive||(Number(x.at)>=rangeStart&&Number(x.at)<=rangeEnd)).slice().sort((a,b)=>(Number(a.at)||0)-(Number(b.at)||0));
 const availableRows=isAdmin?rows:rows.filter(x=>x.title==="What’s up"||Boolean(getId(data[x.id]?.video))||(data[x.id]?.lyrics||[]).length>0),albums=["전체",...new Set(availableRows.map(x=>x.album))],list=useMemo(()=>availableRows.filter(x=>(filter==="전체"||x.album===filter)&&(x.title+" "+x.album+" "+x.year).toLowerCase().includes(q.toLowerCase())),[filter,q,availableRows]);
 useEffect(()=>{if(!isAdmin&&list.length&&!list.some(x=>x.id===selected)){setSelected(list[0].id);setNow(0)}},[isAdmin,list,selected]);
 const update=async patch=>{
   if(!isAdmin)return false;
   const next={...(data[selected]||{video:"",cues:[]}),...patch};
   try{
    await setDoc(doc(db,"songs",selected),{...next,updatedAt:serverTimestamp()},{merge:true});
    return true;
   }catch(e){
    window.alert("저장하지 못했어요. Firestore 보안 규칙을 확인해 주세요.");
    return false;
   }
 };
 useEffect(()=>onSnapshot(collection(db,"songs"),snap=>{
   const next={};snap.forEach(d=>{next[d.id]=d.data()});setData(next);
 },()=>setData({})),[]);
 useEffect(()=>{const id=setInterval(()=>setHeroIndex(i=>(i+1)%heroLines.length),5200);return()=>clearInterval(id)},[]);
 useEffect(()=>{if(!vid||!host.current){if(player.current?.destroy)player.current.destroy();player.current=null;return}let dead=false;const mount=()=>{if(dead||!window.YT?.Player||!host.current)return;if(player.current?.destroy)player.current.destroy();player.current=new window.YT.Player(host.current,{videoId:vid,playerVars:{playsinline:1,rel:0,start:rangeActive?Math.floor(rangeStart):undefined,end:rangeActive?Math.ceil(rangeEnd):undefined},events:{onReady:()=>{const start=rangeActive?rangeStart:0;player.current?.seekTo?.(start,true);setNow(start)}}})};if(window.YT?.Player)mount();else{const old=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{old?.();mount()}}return()=>{dead=true;clearInterval(timer.current);if(player.current?.destroy)player.current.destroy();player.current=null}},[vid,selected,rangeActive,rangeStart,rangeEnd]);
 useEffect(()=>{clearInterval(timer.current);if(vid)timer.current=setInterval(()=>{try{const p=player.current;if(!p?.getCurrentTime)return;const t=p.getCurrentTime(),start=rangeActive?rangeStart:0;if(t<start-.15){p.seekTo(start,true);setNow(start);return}if(rangeActive&&t>=rangeEnd){p.pauseVideo?.();p.seekTo(start,true);setNow(start);return}setNow(t)}catch{}},50);return()=>clearInterval(timer.current)},[vid,rangeActive,rangeStart,rangeEnd]);
 const addLyric=()=>{const text=lyricText.trim(),translation=lyricTranslation.trim();if(!text||!player.current?.getCurrentTime)return;const at=player.current.getCurrentTime();if(rangeActive&&(at<rangeStart||at>rangeEnd)){window.alert("설정한 영상 구간 안에서만 가사를 등록할 수 있어요.");return}update({lyrics:[...(Array.isArray(entry.lyrics)?entry.lyrics:[]),{id:String(Date.now()),at,text,translation,cheer:lyricCheer}]});setLyricText("");setLyricTranslation("");setLyricCheer(false)};
 const startEdit=line=>{setEditingLyricId(line.id);setEditLyricText(line.text);setEditLyricTranslation(line.translation||"");setEditLyricAt(String(line.at));setEditLyricCheer(Boolean(line.cheer))};
 const cancelEdit=()=>{setEditingLyricId(null);setEditLyricText("");setEditLyricTranslation("");setEditLyricAt("");setEditLyricCheer(false)};
 const saveEdit=line=>{const text=editLyricText.trim(),translation=editLyricTranslation.trim(),at=Number(editLyricAt);if(!text||!Number.isFinite(at)||at<0){window.alert("가사와 올바른 재생 시간을 입력해 주세요.");return}update({lyrics:lyrics.map(x=>x.id===line.id?{...x,text,translation,at,cheer:editLyricCheer}:x)});cancelEdit()};
 const activeIndex=lyrics.findIndex((line,i)=>now>=line.at&&(i===lyrics.length-1||now<lyrics[i+1].at));
 useEffect(()=>{const list=lyricsList.current;if(activeIndex<0||!list)return;const lines=list.querySelectorAll(".lyric-line");const current=lines[activeIndex],next=lines[activeIndex+1];if(!current)return;const listRect=list.getBoundingClientRect();const currentTop=current.getBoundingClientRect().top-listRect.top+list.scrollTop;const target=next||current;const targetBottom=target.getBoundingClientRect().bottom-listRect.top+list.scrollTop;const viewTop=list.scrollTop;const viewBottom=viewTop+list.clientHeight;let destination=viewTop;if(currentTop<viewTop)destination=Math.max(0,currentTop-12);else if(targetBottom>viewBottom)destination=Math.max(0,targetBottom-list.clientHeight+18);if(Math.abs(destination-viewTop)>2)list.scrollTo({top:destination,behavior:"smooth"})},[activeIndex]);
 const connect=async()=>{
  if(!isAdmin)return;
  const id=getId(url);
  if(!id){window.alert("올바른 YouTube 링크 또는 11자리 영상 ID를 입력해 주세요.");return}
  const saved=await update({video:"https://www.youtube.com/watch?v="+id});
  if(saved)setUrl("");
 };
 const seek=at=>{const target=rangeActive?Math.max(rangeStart,Math.min(rangeEnd,at)):at;player.current?.seekTo?.(target,true);player.current?.playVideo?.()};
 const setRangePoint=async key=>{if(!player.current?.getCurrentTime)return;const at=Number(player.current.getCurrentTime().toFixed(2));const patch=key==="start"?{rangeStart:at,...(rangeEnd!==null&&rangeEnd<=at?{rangeEnd:null}:{})}:{rangeEnd:at,...(rangeStart!==null&&rangeStart>=at?{rangeStart:null}:{})};await update(patch)};
 const clearRange=()=>update({rangeStart:null,rangeEnd:null});
 return <div className="shell"><header><div className="brand"><img src={process.env.PUBLIC_URL + "/jannabi-logo.svg"} alt="Group Sound JANNABI" /> <span>JANNABI <i>CHEER ARCHIVE</i></span></div><small className="fanmade">FAN-MADE</small></header>{isAdmin&&<div className="admin-bar"><span>관리자 모드 · {user?.email}</span><button onClick={()=>signOut(auth)}>로그아웃</button></div>}
 <main><section className="hero" aria-label="잔나비 사진 배경"><div className="hero-copy"><p className="hero-kicker">잔나비 응원법 아카이브</p><h1 key={heroIndex}>{heroLines[heroIndex].text}</h1><small className="hero-song">{heroLines[heroIndex].song}</small></div></section>
 <div className="layout"><aside className="library"><label className="kicker">01 / SONG INDEX</label><div className="heading"><h2>곡 목록</h2><small>{list.length} TRACKS</small></div><input className="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="⌕  곡명 · 앨범 · 연도 검색"/><select value={filter} onChange={e=>setFilter(e.target.value)}>{albums.map(a=><option key={a}>{a}</option>)}</select><div className="songs">{list.map((s,i)=><button className={s.id===selected?"chosen":""} key={s.id} onClick={()=>{setSelected(s.id);setNow(0)}}><small>{String(i+1).padStart(2,"0")}</small><span><b>{s.title}</b><i>{s.album}</i></span>↗</button>)}{!list.length&&<p>검색 결과가 없어요.</p>}</div></aside>
 <section className="detail"><label className="kicker">02 / LISTEN & CHEER</label><div className="songtitle"><div><small>{song.album} · {song.year}</small><h2>{song.title}</h2><p>잔나비 · JANNABI</p></div><strong>TRACK<br/>{String(rows.indexOf(song)+1).padStart(2,"0")}</strong></div>
 <div className="player"><div className="playerbar"><span>NOW PLAYING</span><span>● READY</span></div>{vid?<div className="video"><div ref={host}/></div>:<div className="videoempty"><b>▶</b><strong>이 곡의 재생 영상을 연결해 주세요</strong><span>YouTube 링크 또는 영상 ID를 입력하면 여기서 재생할 수 있어요.</span></div>}{isAdmin&&<div className="connect"><input value={url} onChange={e=>setUrl(e.target.value)} onKeyDown={e=>e.key==="Enter"&&connect()} placeholder="YouTube URL 붙여넣기"/><button onClick={connect}>{vid?"영상 변경":"영상 연결"}</button></div>}{isAdmin&&vid&&<div className="range-editor"><div><b>영상 재생 구간</b><small>{rangeActive?time(rangeStart)+" – "+time(rangeEnd):"전체 영상 재생 (구간 미설정)"}</small></div><button onClick={()=>setRangePoint("start")}>현재 시간 시작점</button><button onClick={()=>setRangePoint("end")}>현재 시간 종료점</button><button className="range-clear" onClick={clearRange} disabled={!rangeActive}>초기화</button>{rangeStart!==null&&rangeEnd===null&&<small className="range-hint">시작점이 저장됐어요. 영상을 재생해 종료점도 설정해 주세요.</small>}{rangeStart===null&&rangeEnd!==null&&<small className="range-hint">종료점만 저장됐어요. 시작점도 설정해 주세요.</small>}</div>}{vid&&<div className="controls"><span>{time(now)}</span><div><i style={{width:Math.min(100,now/240*100)+"%"}}/></div><button onClick={()=>{const t=player.current?.getCurrentTime?.()??0;if(rangeActive&&t>=rangeEnd)player.current.seekTo(rangeStart,true);else if(rangeActive&&t<rangeStart)player.current.seekTo(rangeStart,true);player.current?.playVideo?.()}}>재생</button><button onClick={()=>player.current?.pauseVideo?.()}>일시정지</button></div>}</div>
 <div className="guidehead"><div><label className="kicker">03 / LYRICS</label><h3>가사</h3></div></div>
 {isAdmin&&<div className="lyric-editor"><div className="lyric-editor-heading"><b>가사 한 줄 추가</b><small>영상을 재생하고 해당 가사가 시작되는 순간에 추가하세요.</small></div><div className="lyric-edit-row lyric-edit-row-bilingual"><input value={lyricText} onChange={e=>setLyricText(e.target.value)} placeholder={song.title==="What’s up"?"English lyric":"가사 한 줄 입력"}/><input value={lyricTranslation} onChange={e=>setLyricTranslation(e.target.value)} placeholder={song.title==="What’s up"?"한국어 번역 (선택)":"번역 / 보조 가사 (선택)"}/><label className="cheer-toggle"><input type="checkbox" checked={lyricCheer} onChange={e=>setLyricCheer(e.target.checked)}/> 응원 가사</label><button disabled={!vid||!lyricText.trim()} onClick={addLyric}>현재 시간에 추가</button></div></div>}
 {lyrics.length?<div className="lyrics-list" ref={lyricsList} aria-label="노래 가사">{lyrics.map((line,i)=><div className={["lyric-line",activeIndex===i?"playing":"",line.cheer?"cheer-line":"",editingLyricId===line.id?"editing-line":""].filter(Boolean).join(" ")} key={line.id}>{editingLyricId===line.id?<div className="lyric-inline-edit"><input className="lyric-edit-text" value={editLyricText} onChange={e=>setEditLyricText(e.target.value)} aria-label="가사 내용 수정"/><input className="lyric-edit-translation" value={editLyricTranslation} onChange={e=>setEditLyricTranslation(e.target.value)} aria-label="번역 수정" placeholder="한국어 번역 / 보조 가사 (선택)"/><label className="cheer-toggle"><input type="checkbox" checked={editLyricCheer} onChange={e=>setEditLyricCheer(e.target.checked)}/> 응원 강조</label><label className="lyric-time-edit">시작 시간(초)<input type="number" min="0" step="0.01" value={editLyricAt} onChange={e=>setEditLyricAt(e.target.value)}/></label><button className="lyric-save" onClick={()=>saveEdit(line)}>저장</button><button className="lyric-cancel" onClick={cancelEdit}>취소</button></div>:<><div className="lyric-copy"><button className="lyric-text" onClick={()=>seek(line.at)}>{line.text}</button>{line.translation&&<div className="lyric-translation">{line.translation}</div>}</div>{line.cheer&&<span className="cheer-tag">응원 구간</span>}{isAdmin&&<><button className="lyric-edit" aria-label="가사 수정" onClick={()=>startEdit(line)}>수정</button><button className="lyric-remove" aria-label="가사 삭제" onClick={()=>{if(window.confirm("이 가사 한 줄을 삭제할까요?"))update({lyrics:lyrics.filter(x=>x.id!==line.id)})}}>×</button></>}</>}</div>)}</div>:<div className="lyrics-empty">{vid?"아직 등록된 가사가 없어요.":"영상과 가사가 등록되면 여기에 표시돼요."}</div>}</section></div>
 </main><footer className="site-footer"><p>이 사이트는 잔나비 팬이 만든 비공식 팬메이드 사이트입니다.</p><small>잔나비 및 관련 권리자와 공식적인 관계가 없으며, 소속사 또는 아티스트가 운영·제작하는 공식 사이트가 아닙니다.</small></footer></div>
}
export default App;
