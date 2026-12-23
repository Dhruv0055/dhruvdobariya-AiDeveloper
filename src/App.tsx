import { useEffect, useState } from 'react'
import { projects, services, stack } from './portfolio'

const email = 'dhruvdobariya005@gmail.com'
const studio = 'https://digitoraproducts.vercel.app'
const policies = [
  ['privacy','Privacy policy','This portfolio has no contact form or advertising cookies. Vercel hosts the pages, Google Fonts supplies the typefaces and Digitora supplies the project images. These services receive browser requests, including your IP address. Email and WhatsApp open external apps. If you contact me, I use the information you send to discuss your enquiry. You can email me to request removal of your message.'],
  ['terms','Terms of use','These projects are shown for portfolio review. Brand names and creative assets belong to their respective owners. Please ask before reusing any work. Demos are for exploration only. Use sample information when trying them.'],
  ['refunds','Refund policy','This portfolio does not take payments. For commissioned work, payment and refund terms depend on the individual project agreement. Please email me with your project details if you have a billing question.']
]
type Project = typeof projects[number]
function Preview({p}:{p:Project}){
  const [failed,setFailed]=useState(false)
  if(!p.image || failed) return null
  return <a className="preview" href={'#project/'+p.slug}>
    <img src={studio+p.image} loading={p.id==='01'?'eager':'lazy'} alt={p.title+' website preview'} width="1600" height="900" onError={()=>setFailed(true)}/>
  </a>
}
function Links({p,full=false}:{p:Project; full?:boolean}){
  return <div className="links">
    {!full && <a href={'#project/'+p.slug}>Read case study</a>}
    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">{p.status==='Demonstration'?'Open demo':'Visit website'}</a>}
    {full && <a href="#work">All projects</a>}
  </div>
}
function Entry({p}:{p:Project}){
  return <article className={p.id==='01'?'lead':''}>
    <Preview p={p}/>
    <div><small>{p.category} / {p.status}</small>
    <h3><a href={'#project/'+p.slug}>{p.title}</a></h3>
    <p>{p.description}</p><Links p={p}/></div>
  </article>
}
function Study({p}:{p:Project}){
  return <section className="study">
    <a href="#work">Back to work</a>
    <h1>{p.title}</h1><small>{p.category} / {p.status}</small>
    <p>{p.overview}</p>
    {p.image ? <Preview p={p}/> : <ol>{(p.kind==='n8n'?['Upload PDF','Extract fields','Validate totals','Review results']:['Scan table QR','Browse menu','Send order','Kitchen display']).map(step=><li key={step}>{step}</li>)}</ol>}
    <h2>Challenge</h2><p>{p.challenge}</p>
    <h2>Solution</h2><p>{p.solution}</p>
    <h2>Features</h2><ul>{p.features.map(item=><li key={item}>{item}</li>)}</ul>
    <h2>Tools</h2><p>{p.technologies.join(' · ')}</p>
    <Links p={p} full/>
  </section>
}
function Home(){
  return <>
    <section className="intro">
      <h1>Dhruv <em>Dobariya</em></h1>
      <div className="split"><small>Web developer & designer<br/>Surat, India</small>
      <p>I build websites, custom software and AI automations. My work ranges from a jewellery price calculator to an n8n workflow that checks invoice totals.</p></div>
    </section>
    <section id="work">
      <div className="bar"><h2>Selected work</h2><nav><a href="#websites">Websites</a><a href="#n8n">n8n workflows</a><a href="#software">Software</a></nav></div>
      {['website','n8n','software'].map((kind,i)=><div className="group" key={kind} id={i===0?'websites':kind}>
        {i!==0 && <h2>{i===1?'n8n workflows':'Custom software'}</h2>}
        {projects.filter(p=>p.kind===kind).map(p=><Entry key={p.id} p={p}/>)}
      </div>)}
    </section>
    <section id="services" className="split ruled"><h2>Services</h2><div>{services.map(([name,desc])=><details key={name}><summary>{name}</summary><p>{desc}</p></details>)}</div></section>
    <section id="about" className="split ruled"><h2>About me</h2><div>
      <p>I'm Dhruv, a developer and designer based in Surat, Gujarat. I work through <a href={studio}>Digitora Solutions</a>. I design interfaces in Figma, build web apps with React and Next.js, and connect business tools using n8n.</p>
      <small>Tools & technologies</small><p>{stack.join(' · ')}</p></div></section>
  </>
}
export function App(){
  const [route,setRoute]=useState(location.hash.slice(1))
  useEffect(()=>{
    const update=()=>setRoute(location.hash.slice(1))
    window.addEventListener('hashchange',update)
    return ()=>window.removeEventListener('hashchange',update)
  },[])
  const project=projects.find(p=>route==='project/'+p.slug)
  const policy=policies.find(([key])=>key===route)
  useEffect(()=>{
    document.title=(project?.title || policy?.[1] || 'Web Developer & AI Automation')+' | Dhruv Dobariya'
    const anchor=document.getElementById(route)
    if(anchor) anchor.scrollIntoView()
    else window.scrollTo(0,0)
  },[route,project,policy])
  return <>
    <header className="bar" id="top"><a className="mark" href="#top" aria-label="Dhruv Dobariya home">DD</a>
      <nav><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
    </header>
    <main>{project?<Study p={project}/>:policy?<section className="study"><h1>{policy[1]}</h1><p>{policy[2]}</p><a href="#top">Home</a></section>:<Home/>}</main>
    <footer id="contact"><small>Contact Dhruv Dobariya</small>
      <h2>Have a project in mind?</h2>
      <div className="links"><a href={'mailto:'+email}>{email}</a><a href="https://wa.me/918160925636">WhatsApp</a></div>
      <div className="bar"><a href="#top">Dhruv Dobariya</a><nav>{policies.map(([key,name])=><a key={key} href={'#'+key}>{name}</a>)}</nav></div>
    </footer>
  </>
}
export default App
