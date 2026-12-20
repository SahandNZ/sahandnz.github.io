const base = process.env.BASE_PATH || ''
const linkedin = 'https://www.linkedin.com/in/sahand-nazarzadeh-aa11751a3/'
const github = 'https://github.com/sahandnz'
const jobs = [
  ['Sep 2026 – 1 Dec 2026','Eosensing','Software Developer · Remote','I developed three web applications for Eosensing: WildfirePath, EyeShine Alert and MapCanva.','Web development · GIS · Web APIs'],
  ['Mar 2024 – Aug 2026','ChatYar','DevOps & Platform Engineer','I managed over 300 services and built a six-node Kubernetes cluster. I automated releases that used to take one to two days, bringing deployment time below 15 minutes.','Kubernetes · Helm · PostgreSQL · Traefik'],
  ['Sep 2023 – Mar 2024','Behsazan Mellat','DevOps & Backend Engineer','I converted nearly 100 financial API endpoints to asynchronous processing. The same hardware handled at least 40% more requests. I also added health checks and automatic rollbacks to deployments.','GitLab CI · Docker · REST APIs · PostgreSQL'],
  ['Jan 2021 – Sep 2023','Finbright','DevOps & Backend Engineer','I rebuilt the data pipelines around Aerospike partitions. Ingestion and read latency fell to about a third of their previous levels.','Aerospike · Linux · Docker · Kubernetes'],
]
function Arrow(){return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 19 19 5M5 5H19V19"/></svg>}
function External({href,children}){return <a href={href} target="_blank" rel="noopener noreferrer">{children}<Arrow/></a>}
const independent = [
  ['TickEra','tickera.xyz','Explore financial charts, test trading ideas on historical data and practise with simulated funds.'],
  ['GeoMind','geomind.team','Design a geothermal heating and cooling plant with AI agents and evaluate it with a digital twin.']
]
const eosensing = [
  ['WildfirePath','wildfirepath.com','Simulate wildfire spread and retrieve burn probabilities and fire perimeters through an API.'],
  ['EyeShine Alert','eyeshinealert.com','Warn drivers about wildlife ahead using collision hotspots and reports from other drivers.'],
  ['MapCanva','mapcanva.com','Find geographic data, analyse it and turn it into interactive maps.']
]

function Collection({title,items,period}){
  return <div className="collection">
    <div className="category"><h3>{title}</h3>{period && <time>{period}</time>}</div>
    <div className="cards">{items.map(([name,domain,description])=>
      <a className="card" key={domain} href={'https://'+domain} target="_blank" rel="noopener noreferrer">
        <img width="1280" height="800" src={base+'/shots/'+domain+'.jpg'} alt={name+' homepage'}/>
        <div><strong>{name}<Arrow/></strong><p>{description}</p></div>
      </a>
    )}</div>
  </div>
}
export default function Home(){
  return <main id="top">
    <header><a className="logo" href="#top" aria-label="Sahand, home">SN<span>.</span></a>
      <nav><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a></nav>
      <a className="cv" href={base+'/Sahand-CV.pdf'} download>Download CV <svg width="16" height="16" viewBox="0 0 20 20" stroke="currentColor" fill="none" strokeWidth="1.6" aria-hidden="true"><path d="M10 1V13M5 8L10 13L15 8M2 14V18H18V14"/></svg></a>
    </header>
    <section className="hero">
      <div><small><i/>Open to work</small>
        <h1>Sahand <br/>Nazarzadeh Dinar<span>.</span></h1>
        <h2>Backend &amp; Platform Engineer</h2>
        <p>I build APIs, run Kubernetes clusters and automate deployments. I’m also building TickEra, an AI tool for financial research.</p>
        <div className="social"><External href={linkedin}>LinkedIn</External><External href={github}>GitHub</External></div>
        <aside>Trondheim, Norway · github.com/sahandnz · linkedin.com/in/sahand-nazarzadeh-aa11751a3</aside>
      </div>
      <figure><img src={base+'/headshot.webp'} width="400" height="400" alt="Sahand Nazarzadeh Dinar"/><figcaption>Trondheim, Norway <span>63°26′ N &nbsp; 10°24′ E</span></figcaption></figure>
    </section>
    <div className="stats">{[['300','+','Production services managed'],['<15',' min','Deployment time at ChatYar'],['40','%+','API throughput increase']].map(([n,u,t])=><div key={n}><strong>{n}<span>{u}</span></strong>{t}</div>)}</div>
    <section id="experience"><h2>Experience</h2>{jobs.map(([date,company,title,text,stack])=><article key={company}><div className="jobMeta"><time>{date}</time><ul>{stack.split(' · ').map(skill=><li key={skill}>{skill}</li>)}</ul></div><div><h3>{company === "ChatYar" ? <External href="https://chatyar.ir">{company}</External> : company}</h3><b>{title}</b><p>{text}</p></div></article>)}</section>
    <section id="projects"><h2>Selected projects</h2>
      <Collection title="Independent &amp; Open Source" items={independent}/>
      <Collection title="Eosensing" period="Sep 2026 – 1 Dec 2026" items={eosensing}/>
    </section>
    <section id="skills"><h2>Technical skills</h2>{[['Backend','Python, FastAPI, Django, Celery, REST APIs'],['Cloud & DevOps','Kubernetes, Docker, Helm, Argo CD, GitLab CI, Linux'],['Data','PostgreSQL, Redis, Aerospike, Elasticsearch'],['Education','BSc in Computer Engineering, Iran University of Science and Technology (2018–2023)']].map(([label,value])=><article key={label}><b>{label}</b><div>{value}</div></article>)}</section>
    <footer><External href={linkedin}>LinkedIn</External><External href={github}>GitHub</External><a href="#top">Back to top ↑</a></footer>
  </main>
}
