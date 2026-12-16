"use client";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Activity, ArrowUpRight, Bell, BookOpen, Building2, CircleHelp, ClipboardList, HeartPulse, LayoutDashboard, LocateFixed, Mail, MapPin, Settings, Shield, Sprout, Users } from "lucide-react";
import { demoService, kinds, population, roles, speciesList, type Input, type Role, type View } from "./service";
import "./workspace.css";

const pages = [
 ["Overview",LayoutDashboard],["Registry",ClipboardList],["Records",BookOpen],["Health",HeartPulse],["Tracking",LocateFixed],["Exchange",Sprout],["Market",Building2],["Support",CircleHelp],["Oversight",Shield],["Messages",Mail],["Notifications",Bell],["Settings",Settings]
] as const;
type Page=typeof pages[number][0];
const rolePages:Record<Role,Page[]> = {
 farmer:["Overview","Registry","Records","Health","Tracking","Exchange","Market","Support","Messages","Notifications","Settings"],
 crop:["Overview","Exchange","Messages","Notifications","Settings"],
 partner:["Overview","Market","Messages","Notifications","Settings"],
 extension:["Overview","Registry","Records","Health","Support","Oversight","Messages","Notifications","Settings"],
 health:["Overview","Health","Messages","Notifications","Settings"],
 supervisor:["Overview","Registry","Records","Health","Exchange","Market","Support","Oversight","Messages","Notifications","Settings"],
 value:["Overview","Registry","Exchange","Market","Messages","Notifications","Settings"],
 coordinator:["Overview","Support","Oversight","Notifications","Settings"],
 security:["Overview","Tracking","Notifications","Settings"],
 admin:["Overview","Oversight","Notifications","Settings"]
};
type Option=string|readonly [string,string];
type Field={name:string;label:string;options?:Option[];initial?:string;type?:string;optional?:boolean;min?:number};
function choice(name:string,label:string,options:Option[],optional=false):Field{return {name,label,options,optional};}
function field(name:string,label:string,initial?:string,optional=false,type?:string):Field{return {name,label,initial,optional,type};}
const money=(n:number)=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(n);
const when=(at:string)=>new Intl.DateTimeFormat("en-NG",{dateStyle:"medium",timeStyle:"short",timeZone:"Africa/Lagos"}).format(new Date(at))+" WAT";
function Card({title,children,subtitle}:{title:string;subtitle?:string;children:ReactNode}){return <section className="il-card"><h2>{title}</h2>{subtitle&&<p className="il-muted">{subtitle}</p>}{children}</section>}
function Empty({text="Nothing recorded here yet."}:{text?:string}){return <p className="il-empty">{text}</p>}
function Row({title,detail,children}:{title:string;detail?:string;children?:ReactNode}){return <article className="il-row"><div><strong>{title}</strong>{detail&&<p>{detail}</p>}</div>{children&&<div className="il-actions">{children}</div>}</article>}
function Pill({children}:{children:ReactNode}){return <span className="il-pill">{children}</span>}
function Fields({fields}:{fields:Field[]}){return <>{fields.map(f=><label key={f.name}>{f.label}{f.options?<select name={f.name} defaultValue={f.initial??""} required={!f.optional}><option value="">{f.optional?"None":"Choose one"}</option>{f.options.map(o=>{const a=typeof o==="string"?o:o[0];const b=typeof o==="string"?o:o[1];return <option value={a} key={a}>{b}</option>;})}</select>:f.type==="textarea"?<textarea name={f.name} maxLength={500} defaultValue={f.initial} required={!f.optional}/>:<input name={f.name} type={f.type??"text"} min={f.min??0} step={f.type==="number"?"any":undefined} defaultValue={f.initial} maxLength={500} required={!f.optional}/>}</label>)}</>}
function Form({fields,submit,onSave}:{fields:Field[];submit:string;onSave:(input:Input)=>Promise<boolean>}){const [busy,setBusy]=useState(false);
 async function save(e:FormEvent<HTMLFormElement>){e.preventDefault();const form=e.currentTarget;setBusy(true);try{if(await onSave(Object.fromEntries(Array.from(new FormData(form).entries()).map(([k,v])=>[k,String(v)]))))form.reset()}finally{setBusy(false)}}
 return <form className="il-form" onSubmit={save}><Fields fields={fields}/><button disabled={busy} className="il-button" type="submit">{busy?"Saving…":submit}</button></form>;
}
function csv(data:string[][]){const range=data.map(r=>r.map(x=>'"'+(/^[=+@-]/.test(x)?"'":"")+x.replace(/"/g,'""')+'"').join(",")).join("\r\n");const url=URL.createObjectURL(new Blob([range],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="ilms-demo-records.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function Map({device}:{device:View["devices"][number]}){const recent=device.points.slice(-18), last=recent[recent.length-1];return <>
 <svg className="il-map" viewBox="0 0 320 192" role="img" aria-label="Illustrative demo area with travel path and last location">
  <defs><pattern id={"grid-"+device.id} width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="#c6d4c9" strokeWidth="1"/></pattern></defs>
  <rect width="320" height="192" fill="#e3ece3"/><rect width="320" height="192" fill={"url(#grid-"+device.id+")"}/>
  <path d="M0 124Q88 104 160 128T320 112M208 0Q170 68 192 112T208 192" fill="none" stroke="#fff" strokeWidth="13"/>
  <rect x="25" y="54" width="158" height="110" rx="10" fill="#b4cbb1" fillOpacity=".5" stroke="#527952" strokeDasharray="5 4"/>
  <text x="33" y="70" fill="#244a35" fontSize="10">Demo farm boundary</text>
  {last&&<><polyline points={recent.map(p=>p.x*3.2+","+p.y*1.92).join(" ")} fill="none" stroke="#244a35" strokeWidth="3"/><circle cx={last.x*3.2} cy={last.y*1.92} r="10" fill="#c27b3f" stroke="white" strokeWidth="3"/></>}
 </svg>
 <p className="il-muted">{last?"Last demo fix: "+when(last.at):"No fix received yet."} Positions are fictional.</p>
 </>}
export default function Workspace(){
 const [actor,setActor]=useState("farmer"),[data,setData]=useState<View|null>(null),[page,setPage]=useState<Page>("Overview");
 const [accounts,setAccounts]=useState<Awaited<ReturnType<typeof demoService.accounts>>>([]);
 const [feedback,setFeedback]=useState({text:"",error:false});
 const [search,setSearch]=useState(""),[filter,setFilter]=useState(""),[selected,setSelected]=useState(""),[create,setCreate]=useState("");
 const [showRegister,setShowRegister]=useState(false),[showReset,setShowReset]=useState(false),[session,setSession]=useState(true);
 const [regMode,setRegMode]=useState("Individual"),[recordKind,setRecordKind]=useState("Feeding"),[listingKind]=useState("Manure");
 useEffect(()=>{const saved=sessionStorage.getItem("ilms-demo-actor")??"farmer";
  demoService.accounts().then(setAccounts);
  demoService.load(saved).then(v=>{setActor(saved);setData(v)}).catch(()=>demoService.load("farmer").then(setData).catch(e=>setFeedback({text:e.message,error:true})));
 },[]);
 const go=(p:Page)=>{setPage(p);setSearch("");setFilter("");setCreate("");setSelected("");setFeedback({text:"",error:false});};
 async function become(id:string){try{const v=await demoService.load(id);sessionStorage.setItem("ilms-demo-actor",id);setActor(id);setData(v);setSession(true);go("Overview")}catch(e){setFeedback({text:(e as Error).message,error:true})}}
 async function perform(action:string,input:Input={}){try{const v=await demoService.act(actor,action,input);setData(v);setAccounts(await demoService.accounts());setFeedback({text:action==="ping"?"Demo location updated.":"Saved to the demo workspace.",error:false});return true}catch(e){setFeedback({text:(e as Error).message,error:true});return false}}
 const post=(action:string,fixed:Input={}):((i:Input)=>Promise<boolean>)=>i=>perform(action,{...i,...fixed});
 if(!data)return <main className="il-wrap" aria-live="polite">{feedback.text||"Opening ILMS workspace…"}</main>;
 const me=data.user, role=me.role, farmer=role==="farmer", supervisor=role==="supervisor";
 const allowed=rolePages[role], animals=data.animals, mine=animals.filter(a=>a.owner===actor&&a.state==="active");
 const options=(items:typeof animals)=>items.map(a=>[a.id,a.name+" · "+a.species] as const);
 const names=(key:string)=>data.users.find(u=>u.id===key)?.name??"Demo participant";
 const findAnimal=(key:string)=>animals.find(a=>a.id===key)?.name??"Animal record";
 const match=(s:string)=>s.toLowerCase().includes(search.trim().toLowerCase());
 const performButton=(name:string,action:string,input:Input)=> <button className="il-small" type="button" onClick={()=>void perform(action,input)}>{name}</button>;
 const showList=<T,>(xs:T[],render:(x:T)=>ReactNode,empty?:string)=>xs.length?xs.map(render):<Empty text={empty}/>;
 const num=(name:string,text:string,initial?:string,optional=false)=>field(name,text,initial,optional,"number");
 const recordsIn=data.records.filter(r=>["Sale","Income"].includes(r.kind)).reduce((a,r)=>a+r.amount,0);
 const recordsOut=data.records.filter(r=>["Feed purchase","Expense"].includes(r.kind)).reduce((a,r)=>a+r.amount,0);
 const recordChoices:KindField=recordKind==="Feeding"||recordKind==="Feed purchase"?{qty:"Feed (kg)",animal:recordKind==="Feeding"}:recordKind==="Production"?{qty:"Output (selected unit in note)",animal:true}:["Birth","Acquisition","Mortality","Sale"].includes(recordKind)?{qty:"Number of animals",animal:true}:{qty:"Quantity",animal:["Medication","Vaccination","Breeding"].includes(recordKind)};
 const visibleListings=data.listings.filter(l=>page==="Market"?l.resource==="Livestock":l.resource!=="Livestock");
 const relevantExchanges=data.exchanges.filter(e=>{const l=data.listings.find(x=>x.id===e.listing);return l?(page==="Market"?l.resource==="Livestock":l.resource!=="Livestock"):true});
 const nav=pages.filter(([p])=>allowed.includes(p));
 const unread=data.notifications.filter(x=>!x.read).length;
 const openAction=(label:string)=> <button type="button" className="il-button" onClick={()=>setCreate(create?"":label)}>{create?"Close form":label}</button>;
 const selectedAnimal=animals.find(a=>a.id===selected);
 return <div className="il-app"><a className="il-skip" href="#il-content">Skip to workspace</a>
 <header className="il-header"><Link href="/" className="il-brand"><span><Activity size={20}/></span><span><strong>ILMS</strong><small>L-PRES · Plateau State</small></span></Link><div className="il-header-right"><Pill>Fictional demo</Pill><button className="il-small" onClick={()=>{setSession(!session);setShowRegister(false);setFeedback({text:"",error:false});}}>{session?"Switch account":"Back to workspace"}</button></div></header>
 {!session?<main id="il-content" className="il-content il-access">
 <Card title={showRegister?"Create a demo farmer account":"Open a demo workspace"} subtitle="No real credentials or personal information. Institutional roles are preset for the demonstration.">
 {showRegister?<Form fields={[field("name","Fictional name"),field("farm","Fictional farm"),field("area","Demo area","North field"),choice("role","Account type",[["farmer","Livestock farmer"],["crop","Crop farmer"]])]} submit="Create demo account" onSave={async i=>{try{const v=await demoService.register(i);setAccounts(await demoService.accounts());await become(v.user.id);return true}catch(e){setFeedback({text:(e as Error).message,error:true});return false}}}/>:<Form fields={[choice("account","Demo account",accounts.map(x=>[x.id,x.name+" · "+roles[x.role]] as const))]} submit="Open workspace" onSave={async i=>{await become(i.account);return false}}/>}
 {feedback.text&&<p role="status" className={feedback.error?"il-error":"il-success"}>{feedback.text}</p>}
 <button className="il-small" onClick={()=>setShowRegister(!showRegister)}>{showRegister?"Use a demo account":"Register a fictional farm"}</button></Card>
 </main>:<div className="il-layout">
 <aside className="il-nav" aria-label="Workspace navigation"><div className="il-account"><Users size={19}/><span><strong>{me.name}</strong><small>{roles[role]}</small></span></div><nav>{nav.map(([name,Icon])=><button type="button" key={name} aria-current={page===name?"page":undefined} onClick={()=>go(name)}><Icon size={17}/><span>{name}</span>{name==="Notifications"&&unread>0&&<b>{unread}</b>}</button>)}</nav></aside>
 <main id="il-content" className="il-content"><div className="il-title"><p>{roles[role]} workspace</p><h1>{page==="Overview"?me.farm:page}</h1><span><MapPin size={15}/>{me.area} · Plateau demo</span></div>
 {feedback.text&&<p role={feedback.error?"alert":"status"} className={feedback.error?"il-error":"il-success"}>{feedback.text}</p>}
 {page==="Overview"&&<><div className="il-stats">
 {[
 [farmer?"Active livestock":"Visible livestock",population(animals)],
 [role==="crop"||role==="partner"?"Exchange / market requests":"Open health reports",role==="crop"||role==="partner"?data.exchanges.filter(e=>["Requested","Accepted"].includes(e.state)).length:data.cases.filter(c=>c.stage!=="Closed").length],
 ["Unread updates",unread]
 ].map(([title,n])=><div key={title}><span>{title}</span><strong>{n}</strong></div>)}</div><Card title="Quick actions"><div className="il-shortcuts">{nav.filter(([p])=>["Registry","Health","Tracking","Exchange","Market","Support","Oversight"].includes(p)).map(([p,Icon])=><button key={p} onClick={()=>go(p)}><Icon size={19}/>{p}<ArrowUpRight size={15}/></button>)}</div></Card>
 <Card title="Recent updates">{showList(data.notifications.slice(0,4),n=><Row key={n.id} title={n.text} detail={when(n.at)}/>,"No workflow alerts yet.")}</Card></>}
 {page==="Registry"&&<>
 {farmer&&<Card title="Register livestock" subtitle="Register a new animal or identify a member of an existing group. Identifying a member does not add to the headcount.">
 <label className="il-single">Registration type<select value={regMode} onChange={e=>setRegMode(e.target.value)}><option>Individual</option><option>Group</option><option>Identify in group</option></select></label>
 <Form key={regMode} fields={[field("name",regMode==="Group"?"Group name":"Animal name"),...(regMode==="Identify in group"?[choice("group","Existing group",options(mine.filter(a=>!a.tag&&a.untagged>0)))]:[choice("species","Species",speciesList)]),...(regMode==="Group"?[num("quantity","Headcount")]:[field("tag","Tag ID")])]} submit={regMode==="Identify in group"?"Identify animal":"Register livestock"} onSave={post("animal",{mode:regMode})}/></Card>}
 {farmer&&mine.filter(a=>!a.tag).length>1&&<Card title="Move animals between groups" subtitle="Moving untagged animals keeps the farm total unchanged."><Form fields={[choice("source","From group",options(mine.filter(a=>!a.tag))),choice("target","To group",options(mine.filter(a=>!a.tag))),num("quantity","Number to move")]} submit="Move animals" onSave={post("transfer")}/></Card>}
 <Card title="Livestock register"><div className="il-search"><input aria-label="Search livestock" placeholder="Search animal, group or tag" value={search} onChange={e=>setSearch(e.target.value)}/><select aria-label="Filter by species" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All species</option>{speciesList.map(x=><option key={x}>{x}</option>)}</select></div>
 {showList(animals.filter(a=>(!filter||a.species===filter)&&match([a.name,a.species,a.tag].join(" "))),a=><Row key={a.id} title={a.name} detail={a.species+" · "+(a.tag||a.untagged+" untagged")+" · "+a.state}><button className="il-small" onClick={()=>setSelected(a.id)}>View</button></Row>)}
 {selectedAnimal&&<div className="il-inset"><strong>{selectedAnimal.name}</strong><p>{selectedAnimal.species} · {selectedAnimal.tag||"Group registration"} · {names(selectedAnimal.owner)}</p>{selectedAnimal.group&&<p>Group: {findAnimal(selectedAnimal.group)}</p>}<p>{data.records.filter(r=>r.animal===selectedAnimal.id).length} linked records</p><button className="il-small" onClick={()=>setSelected("")}>Close details</button></div>}</Card></>}
 {page==="Records"&&<>
 <div className="il-stats">{[["Income",money(recordsIn)],["Expenses",money(recordsOut)],["Net",money(recordsIn-recordsOut)]].map(([t,n])=><div key={t}><span>{t}</span><strong>{n}</strong></div>)}</div>
 {farmer&&<Card title="Add a farm record" subtitle={"Feed stock: "+(data.feed[actor]??0)+" kg. Stock, sales and population update from these records."}>
 <label className="il-single">Record type<select value={recordKind} onChange={e=>setRecordKind(e.target.value)}>{kinds.map(k=><option key={k}>{k}</option>)}</select></label>
 <Form key={recordKind} fields={[...(recordChoices.animal?[choice("animal","Animal or group",options(mine))]:[]),num("quantity",recordChoices.qty,"1"),...(["Feed purchase","Sale","Income","Expense"].includes(recordKind)?[num("amount","Amount (₦)",undefined,true)]:[]),...(recordKind==="Vaccination"?[field("due","Follow-up date",undefined,true,"date")]:[]),field("note",recordKind==="Production"?"Product and unit (e.g. milk in litres)":"Notes",undefined,recordKind!=="Production","textarea")]} submit="Save record" onSave={post("record",{kind:recordKind})}/></Card>}
 {farmer&&<Card title="Vaccination follow-ups">{showList(data.records.filter(x=>x.due).sort((a,b)=>(a.due??"").localeCompare(b.due??"")),x=><Row key={x.id} title={findAnimal(x.animal)} detail={"Follow-up: "+x.due}/>)}</Card>}
 <Card title="Record history"><div className="il-search"><input aria-label="Search records" placeholder="Search by record type or note" value={search} onChange={e=>setSearch(e.target.value)}/><button className="il-small" onClick={()=>csv([["Date","Type","Animal","Quantity","Amount NGN","Note"],...data.records.map(r=>[r.at,r.kind,findAnimal(r.animal),String(r.quantity),String(r.amount),r.note])])}>Export CSV</button></div>
 {showList(data.records.filter(r=>match(r.kind+" "+r.note)),r=><Row key={r.id} title={r.kind+(r.animal?" · "+findAnimal(r.animal):"")} detail={when(r.at)+" · "+r.quantity+(r.amount?" · "+money(r.amount):"")+(r.note?" · "+r.note:"")}/>)}</Card></>}
 {page==="Health"&&<>
 {farmer&&<Card title="Report a health concern" subtitle="Describe what you observed. A report is not a diagnosis."><Form fields={[choice("animal","Animal or group",options(mine)),field("detail","What did you observe?",undefined,false,"textarea")]} submit="Send demo health report" onSave={post("report")}/></Card>}
 <Card title="Health reports">{showList(data.cases,c=><Row key={c.id} title={c.detail} detail={findAnimal(c.animal)+" · "+names(c.owner)+(c.verification?" · "+c.verification:"")}><Pill>{c.stage}</Pill>{["health","extension"].includes(role)&&c.stage==="Submitted"&&performButton("Start review","case",{id:c.id,stage:"In review"})}{["health","extension"].includes(role)&&c.stage==="In review"&&performButton("Refer","case",{id:c.id,stage:"Referred"})}{role==="health"&&["In review","Referred"].includes(c.stage)&&<button className="il-small" onClick={()=>setSelected(c.id)}>Close case</button>}</Row>)}
 {selected&&role==="health"&&<Form fields={[field("note","Review outcome",undefined,false,"textarea")]} submit="Save closure" onSave={async i=>{const ok=await perform("case",{...i,id:selected,stage:"Closed"});if(ok)setSelected("");return ok}}/>}</Card>
 {["health","supervisor"].includes(role)&&<Card title="Prepare an advisory" subtitle="Use a fictional reference. A supervisor publishes it to matching demo farms."><Form fields={[field("title","Title"),field("area","Demo area or All","North field"),choice("species","Species",["All",...speciesList]),field("source","Fictional bulletin reference"),field("detail","Plain-language guidance",undefined,false,"textarea")]} submit="Save draft" onSave={post("notice")}/></Card>}
 <Card title="Advisories">{showList(data.notices,n=><Row key={n.id} title={n.title} detail={n.area+" · "+n.species+" · "+n.text+" · "+n.source}><Pill>{n.state}</Pill>{supervisor&&n.state==="Draft"&&performButton("Publish demo advisory","publish",{id:n.id})}</Row>,"No advisories for this workspace.")}</Card></>}
 {page==="Tracking"&&<>
 {farmer&&<Card title="Pair a tracking device" subtitle="Use demo serials only. Hardware is not connected."><Form fields={[choice("animal","Tagged animal",options(mine.filter(a=>a.tag))),field("serial","Demo device serial")]} submit="Pair device" onSave={post("pair")}/></Card>}
 <div className="il-grid">{data.devices.map(d=><Card key={d.id} title={findAnimal(d.animal)} subtitle={d.serial+" · "+d.points.length+" recorded fixes"}><Map device={d}/>{farmer&&<div className="il-actions">{performButton("Move inside boundary","ping",{id:d.id,scenario:"Inside"})}{performButton("Simulate boundary exit","ping",{id:d.id,scenario:"Outside"})}</div>}<details><summary>Movement history</summary>{showList(d.points.slice().reverse(),(p)=><p key={p.at+"-"+p.x+"-"+p.y}>{when(p.at)} · demo grid {p.x}, {p.y}</p>)}</details></Card>)}</div>
 {farmer&&<Card title="Report missing livestock"><Form fields={[choice("animal","Tagged animal",options(mine.filter(x=>x.tag)))]} submit="Open missing report" onSave={post("missing")}/></Card>}
 <Card title="Security incidents">{showList(data.incidents,x=><Row key={x.id} title={x.reason+" · "+findAnimal(x.animal)} detail={when(x.at)}><Pill>{x.state}</Pill>{x.state==="Open"&&performButton("Mark resolved","recover",{id:x.id})}</Row>)}</Card></>}
 {["Exchange","Market"].includes(page)&&<>
 {((page==="Exchange"&&["crop","farmer"].includes(role))||(page==="Market"&&farmer))&&<Card title={page==="Market"?"Make livestock available":role==="crop"?"List a feed resource":"List manure"} subtitle={page==="Market"?"Expressions of interest only. Sales are recorded separately.":"Coordinate a resource handoff without collecting payment."}>
 {openAction("Add listing")}{(create||selected)&&<Form key={selected||page} fields={[
 field("title","Listing title",visibleListings.find(x=>x.id===selected)?.title),
 ...(page==="Market"?[{...choice("animal","Available animal or group",options(mine)),initial:visibleListings.find(x=>x.id===selected)?.animal}]:[num("quantity","Available quantity",visibleListings.find(x=>x.id===selected)?.quantity.toString()),field("unit","Unit",visibleListings.find(x=>x.id===selected)?.unit??(role==="crop"?"kg":"bags"))])
 ]} submit={selected?"Save changes":"Publish listing"} onSave={async i=>{const ok=await perform("listing",{...i,id:selected,resource:page==="Market"?"Livestock":listingKind});if(ok){setSelected("");setCreate("")}return ok}}/>}</Card>}
 <Card title={page==="Market"?"Available livestock":"Available resources"}><div className="il-search"><input aria-label="Search listings" placeholder="Search listings" value={search} onChange={e=>setSearch(e.target.value)}/></div>
 {showList(visibleListings.filter(l=>match(l.title)),l=><Row key={l.id} title={l.title} detail={l.resource+" · "+l.quantity+" "+l.unit+" · "+names(l.owner)}>
 <Pill>{l.available?"Available":"Unavailable"}</Pill>{l.owner===actor?<><button className="il-small" onClick={()=>{setSelected(l.id);setCreate("")}}>Edit listing</button>{l.available&&performButton("Withdraw","withdraw",{id:l.id})}</>:l.available&&((l.resource==="Livestock"&&role==="partner")||(l.resource==="Feed"&&farmer)||(l.resource==="Manure"&&role==="crop"))&&<Form fields={[num("quantity","Quantity","1")]} submit={page==="Market"?"Express interest":"Request"} onSave={post("request",{id:l.id})}/>}</Row>)}</Card>
 <Card title={page==="Market"?"Engagements":"Exchange requests"}>{showList(relevantExchanges,e=><Row key={e.id} title={data.listings.find(l=>l.id===e.listing)?.title??"Listing request"} detail={names(e.from)+" · "+e.quantity+" requested"}><Pill>{e.state}</Pill>{e.to===actor&&e.state==="Requested"&&<>{performButton("Accept","exchange",{id:e.id,state:"Accepted"})}{performButton("Decline","exchange",{id:e.id,state:"Declined"})}</>}{e.from===actor&&e.state==="Requested"&&performButton("Cancel","exchange",{id:e.id,state:"Cancelled"})}{e.to===actor&&e.state==="Accepted"&&performButton("Complete handoff","exchange",{id:e.id,state:"Completed"})}</Row>)}</Card></>}
 {page==="Support"&&<>
 {farmer&&<Card title="Ask an extension worker"><Form fields={[field("detail","What do you need help with?",undefined,false,"textarea")]} submit="Send support request" onSave={post("support")}/></Card>}
 <Card title="Visits and follow-ups">{showList(data.support,x=><Row key={x.id} title={x.detail} detail={names(x.owner)+" · "+(x.note||"No visit note yet.")}><Pill>{x.state}</Pill>{!farmer&&["extension","coordinator"].includes(role)&&x.state!=="Closed"&&<button className="il-small" onClick={()=>setSelected(x.id)}>Record follow-up</button>}</Row>)}
 {selected&&!farmer&&<Form fields={[choice("state","Outcome",["Scheduled","Closed"]),field("note","Visit or follow-up note",undefined,false,"textarea")]} submit="Save follow-up" onSave={async i=>{const ok=await perform("visit",{...i,id:selected});if(ok)setSelected("");return ok}}/>}</Card></>}
 {page==="Oversight"&&<>
 {role==="admin"&&<Card title="Demo account access" subtitle="Disabling access only affects this browser demonstration.">{data.users.filter(x=>x.id!==actor).map(u=><Row key={u.id} title={u.name} detail={roles[u.role]}><Pill>{u.enabled?"Active":"Disabled"}</Pill>{performButton(u.enabled?"Disable":"Restore","access",{id:u.id})}</Row>)}</Card>}
 {supervisor&&<Card title="Institutional announcements"><Form fields={[field("title","Title"),field("area","Demo area or All","All"),field("detail","Announcement",undefined,false,"textarea")]} submit="Send demo announcement" onSave={post("announce")}/></Card>}
 {role==="coordinator"&&<Card title="Extension assignments"><Form fields={[choice("farmer","Livestock farmer",data.users.filter(x=>x.role==="farmer").map(x=>[x.id,x.name] as const)),choice("worker","Extension worker",data.users.filter(x=>x.role==="extension").map(x=>[x.id,x.name] as const))]} submit="Assign worker" onSave={post("assign")}/></Card>}
 {["supervisor","extension"].includes(role)&&<Card title="Farm oversight">{showList(data.users.filter(x=>x.role==="farmer"&&(supervisor||data.assignments[x.id]===actor)),u=><Row key={u.id} title={u.farm} detail={u.area+" · "+population(animals.filter(a=>a.owner===u.id))+" active livestock"}><Pill>{data.assignments[u.id]?names(data.assignments[u.id]):"Unassigned"}</Pill></Row>)}{supervisor&&speciesList.map(x=><Row key={x} title={x} detail={population(animals.filter(a=>a.species===x))+" active animals"}/>)}</Card>}
 {(role==="admin"||supervisor)&&<Card title="Demo activity log">{showList(data.audit.slice(0,25),a=><Row key={a.id} title={a.event} detail={names(a.actor)+" · "+when(a.at)}/>)}</Card>}</>}
 {page==="Messages"&&<Card title="Workflow messages" subtitle="Only linked participants can exchange messages. No external messages are sent."><Form fields={[choice("to","Recipient",data.users.filter(x=>x.id!==actor&&(data.exchanges.some(e=>[e.from,e.to].includes(x.id)&&[e.from,e.to].includes(actor))||data.assignments[actor]===x.id||data.assignments[x.id]===actor||(x.role==="health"&&data.cases.some(c=>c.owner===actor))||(role==="health"&&data.cases.some(c=>c.owner===x.id)))).map(x=>[x.id,x.name] as const)),field("detail","Message",undefined,false,"textarea")]} submit="Send demo message" onSave={post("message")}/>{showList(data.messages,m=><Row key={m.id} title={m.text} detail={names(m.from)+" to "+names(m.to)+" · "+when(m.at)}/>)}</Card>}
 {page==="Notifications"&&<Card title="Updates">{showList(data.notifications,n=><Row key={n.id} title={n.text} detail={when(n.at)}>{n.read?<Pill>Read</Pill>:performButton("Mark read","read",{id:n.id})}</Row>)}</Card>}
 {page==="Settings"&&<><Card title="Demo profile"><Form key={actor} fields={[field("name","Display name",me.name),field("farm","Farm or office",me.farm),field("area","Demo area",me.area)]} submit="Save profile" onSave={post("profile")}/></Card>
 <Card title="Presentation controls" subtitle="Restore fictional data in this browser only. This will remove records created in the demo.">{showReset?<div className="il-actions"><button className="il-button" onClick={()=>void demoService.reset().then(async()=>{setAccounts(await demoService.accounts());await become("farmer");setShowReset(false);setFeedback({text:"Demo restored.",error:false})})}>Confirm reset</button><button className="il-small" onClick={()=>setShowReset(false)}>Cancel</button></div>:<button className="il-small" onClick={()=>setShowReset(true)}>Reset demo data</button>}</Card></>}
 <footer className="il-footer">ILMS · MIC demonstration. No production authentication, device connection or external notifications.</footer>
 </main></div>}</div>
}
type KindField={qty:string;animal:boolean};
