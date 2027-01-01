import {WeddingLocations} from "@/components/wedding-locations";
import {WeddingCountdown} from "@/components/wedding-countdown";
import {weddingDefaults} from "@/lib/wedding-locations";

export function StaticWeddingPage(){
 return <><header><a className="brand" href="#home">R <i>&amp;</i> G</a><nav><a href="#details">Details</a><a href="#attire">Attire</a><a className="nav-rsvp" href="#rsvp">RSVP</a></nav></header>
 <main id="home"><section className="hero"><div className="hero-inner"><div className="ornament"><span></span> <b>❋</b> <span></span></div><p className="eyebrow">Together with our families</p><h1>Rei <em>&amp;</em> Geneva</h1><p className="names">Rei Joshua Balboa &amp; Geneva Krizle Artuz</p><div className="date"><span>Friday</span><strong>10 September 2027</strong><span>Philippines</span></div><p className="welcome">We look forward to sharing this beautiful day with the people we love.</p><a className="button" href="#rsvp">Kindly RSVP</a><WeddingCountdown/></div></section>
 <WeddingLocations info={weddingDefaults}/>
 <section className="attire" id="attire"><div className="section"><p className="eyebrow">What to wear</p><h2>Our wedding palette</h2><p className="intro">Soft, elegant tones inspired by nature. The final attire guide will be announced soon.</p><div className="swatches">{[["Soft mint","#b9d6c9"],["Sage green","#8b9d83"],["Dusty blue","#92aebf"],["Warm ivory","#f4efdf"]].map(([name,color])=><div key={name}><div className="swatch" style={{background:color}}/><span>{name}</span></div>)}</div></div></section>
 <section className="section rsvp" id="rsvp"><p className="eyebrow">Kindly respond</p><h2>Will you join us?</h2><p className="intro">Please contact Rei or Geneva using the contact details on your invitation to let us know if you can join us.</p><div className="rsvp-card"><p>We look forward to hearing from you.</p></div></section></main>
 <footer><div className="brand">R <i>&amp;</i> G</div><p>10 September 2027</p></footer></>;
}
