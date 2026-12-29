import React,{useEffect,useMemo,useRef,useState} from "react";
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
["사운드 오브 뮤직","사운드 오브 뮤직 pt.2 : LIFE","2025"]
].map((r,i)=>({id:String(i),title:r[0],album:r[1],year:r[2]}));
const heroLines=[
"오래된 노래처럼, 오래 남을 순간.",
"오늘 밤은 조금 더 천천히 흘러가길.",
"우리의 계절은 아직 끝나지 않았으니까.",
"별빛 아래 다시 만나는 노래들.",
"잊고 있던 마음을 꺼내 듣는 시간.",
"노래가 흐르면, 기억도 함께 춤을 춘다.",
"청춘의 한 페이지를 함께 부르는 밤."
];
const KEY="jannabi-cheer-v1",load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}};
const getId=v=>{try{let u=new URL(v);return u.hostname.includes("youtu.be")?u.pathname.slice(1).split("/")[0]:u.searchParams.get("v")||""}catch{return /^[\w-]{11}$/.test(v.trim())?v.trim():""}};
const time=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
export default function App(){
 const [data,setData]=useState(load),[selected,setSelected]=useState("0"),[q,setQ]=useState(""),[filter,setFilter]=useState("전체"),[url,setUrl]=useState(""),[label,setLabel]=useState(""),[practice,setPractice]=useState(false),[now,setNow]=useState(0);
 const player=useRef(null),host=useRef(null),timer=useRef(null),song=rows.find(x=>x.id===selected)||rows[0],entry=data[selected]||{video:"",cues:[]},vid=getId(entry.video),cues=[...(entry.cues||[])].sort((a,b)=>a.at-b.at);
 const albums=["전체",...new Set(rows.map(x=>x.album))],list=useMemo(()=>rows.filter(x=>(filter==="전체"||x.album===filter)&&x.title.toLowerCase().includes(q.toLowerCase())),[filter,q]);
 const update=patch=>setData(old=>({...old,[selected]:{...(old[selected]||{video:"",cues:[]}),...patch}}));
 useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(data))},[data]);
 useEffect(()=>{const t=setInterval(()=>setHeroIndex(i=>(i+1)%heroLines.length),5200);return()=>clearInterval(t)},[]);
 useEffect(()=>{if(!vid||!host.current){if(player.current?.destroy)player.current.destroy();player.current=null;return}let dead=false;const mount=()=>{if(dead||!window.YT?.Player||!host.current)return;if(player.current?.destroy)player.current.destroy();player.current=new window.YT.Player(host.current,{videoId:vid,playerVars:{playsinline:1,rel:0},events:{onReady:()=>setNow(0)}})};if(window.YT?.Player)mount();else{const old=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{old?.();mount()}}return()=>{dead=true;clearInterval(timer.current);if(player.current?.destroy)player.current.destroy();player.current=null}},[vid,selected]);
 useEffect(()=>{clearInterval(timer.current);if(vid)timer.current=setInterval(()=>{try{if(player.current?.getCurrentTime)setNow(player.current.getCurrentTime())}catch{}},300);return()=>clearInterval(timer.current)},[vid]);
 const add=()=>{if(!player.current?.getCurrentTime)return;update({cues:[...cues,{id:String(Date.now()),at:player.current.getCurrentTime(),label:label.trim()||"응원 타이밍"}]});setLabel("")};
 const active=[...cues].reverse().find(c=>now>=c.at&&now<c.at+5);
 const connect=()=>{let id=getId(url);if(id){update({video:"https://www.youtube.com/watch?v="+id});setUrl("")}};
 const seek=at=>{player.current?.seekTo?.(at,true);player.current?.playVideo?.()};
 return <div className="shell"><header><div className="brand"><b>J</b> JANNABI <i>CHEER ARCHIVE</i></div><small> A LITTLE GUIDE FOR THE CROWD</small></header>
 <main><section className="hero"><div><label>GROUP SOUND · SINCE 2014</label><h1 key={heroIndex} className="hero-phrase">{heroLines[heroIndex]}</h1><p>오래된 노래와 오늘의 목소리가 만나는 곳.</p><small>THE SOUND OF OUR YOUTH　✳　VOL. 01</small></div><div className="vinyl"><div><b>J</b><small>JANNABI<br/>SIDE A</small></div></div></section>
 <aside className="notice">●　<b>응원법 안내</b> — 확인된 자료만 안내합니다. 검증되지 않은 응원 구호는 임의로 만들지 않으며, 직접 타이밍을 기록해 나만의 가이드를 만들 수 있어요.</aside>
 <div className="layout"><aside className="library"><label className="kicker">01 / SONG INDEX</label><div className="heading"><h2>곡 목록</h2><small>{list.length} TRACKS</small></div><input className="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="⌕  곡 제목 검색"/><select value={filter} onChange={e=>setFilter(e.target.value)}>{albums.map(a=><option key={a}>{a}</option>)}</select><div className="songs">{list.map((s,i)=><button className={s.id===selected?"chosen":""} key={s.id} onClick={()=>{setSelected(s.id);setPractice(false);setNow(0)}}><small>{String(i+1).padStart(2,"0")}</small><span><b>{s.title}</b><i>{s.album}</i></span>↗</button>)}{!list.length&&<p>검색 결과가 없어요.</p>}</div><p className="footnote">발매 정보 기반의 참고용 목록이며 전체 발매곡을 망라한다고 보장하지 않습니다.</p></aside>
 <section className="detail"><label className="kicker">02 / LISTEN & CHEER</label><div className="songtitle"><div><small>{song.album} · {song.year}</small><h2>{song.title}</h2><p>잔나비 · JANNABI</p></div><strong>TRACK<br/>{String(rows.indexOf(song)+1).padStart(2,"0")}</strong></div>
 <div className="player"><div className="playerbar"><span>NOW PLAYING</span><span>● READY</span></div>{vid?<div className="video"><div ref={host}/></div>:<div className="videoempty"><b>▶</b><strong>이 곡의 재생 영상을 연결해 주세요</strong><span>YouTube 링크 또는 영상 ID를 입력하면 여기서 재생할 수 있어요.</span></div>}<div className="connect"><input value={url} onChange={e=>setUrl(e.target.value)} onKeyDown={e=>e.key==="Enter"&&connect()} placeholder="YouTube URL 붙여넣기"/><button onClick={connect}>영상 연결</button></div>{vid&&<div className="controls"><span>{time(now)}</span><div><i style={{width:Math.min(100,now/240*100)+"%"}}/></div><button onClick={()=>player.current?.playVideo?.()}>재생</button><button onClick={()=>player.current?.pauseVideo?.()}>일시정지</button></div>}</div>
 <div className="guidehead"><div><label className="kicker">03 / CHEER NOTES</label><h3>응원 타이밍 노트</h3></div><button className={practice?"on":""} onClick={()=>setPractice(!practice)}>{practice?"연습 모드 끄기":"연습 모드 시작"} ↗</button></div>
 {practice&&<div className="practice"><small>PRACTICE MODE</small><b>{active?.label||"다음 응원 타이밍을 기다리는 중"}</b><span>{active?"지금 함께 외쳐 보세요 · "+time(active.at):"영상이 재생되면 등록한 타이밍에 맞춰 안내할게요."}</span></div>}
 <div className="editor"><div><b>현재 재생 위치에 타이밍 추가</b><small>영상을 재생한 뒤, 응원할 순간에 버튼을 눌러 저장하세요.</small></div><div className="editrow"><input value={label} onChange={e=>setLabel(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="예: 후렴 시작 / 다 같이 박수"/><button disabled={!vid} onClick={add}>＋ 타이밍 기록</button></div></div>
 <div className="cuehead"><b>내 응원 타이밍</b><small>{cues.length} NOTES</small></div>{cues.length?<div className="cues">{cues.map(c=><div className={active?.id===c.id?"cue current":"cue"} key={c.id}><button onClick={()=>seek(c.at)}>{time(c.at)} ↗</button><span>{c.label}</span><button className="remove" onClick={()=>update({cues:cues.filter(x=>x.id!==c.id)})}>×</button></div>)}</div>:<div className="empty">아직 기록된 타이밍이 없어요. 영상을 연결하고 첫 응원 포인트를 추가해 보세요.</div>}
 <div className="verified"><b>✳　공식 응원법 자료 확인 중</b><p>공식 안내와 팬이 만든 기록을 구분해 표시할 예정이에요. 출처가 확인되지 않은 구호는 사실처럼 안내하지 않습니다.</p></div></section></div>
 <div className="bottom"><b>KEEP THE MOMENT, KEEP THE SONG.</b><span>영상 링크와 응원 타이밍은 현재 브라우저에 저장됩니다.</span><a href="https://www.melon.com/artist/album.htm?artistId=772253" target="_blank" rel="noreferrer">잔나비 발매 정보 참고 ↗</a></div></main><footer><span>JANNABI CHEER ARCHIVE</span><span>MADE FOR THE SONGS WE LOVE · 2026</span></footer></div>
}