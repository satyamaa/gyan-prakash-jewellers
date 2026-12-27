import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, Instagram, Menu, Gem, ShieldCheck, Sparkles, Clock3 } from "lucide-react";

const WA = "https://wa.me/919839329220?text=Namaste%2C%20I%20would%20like%20to%20enquire%20about%20your%20jewellery%20collection.";
const MAP = "https://share.google/2ElEI9gtJNYQQVpSW";
const collections = [
  { name: "Gold Jewellery", note: "Classic pieces, crafted to last", image: "photo-1617038220319-276d3cfab638" },
  { name: "Diamond Jewellery", note: "A little brilliance, every day", image: "photo-1599643478518-a784e5dc4c8f" },
  { name: "Bridal Collection", note: "Made for once-in-a-lifetime moments", image: "photo-1605100804763-247f67b3557e" },
  { name: "Silver Jewellery", note: "Understated, timeless elegance", image: "photo-1611652022419-a9419f74343d" },
];
const demo = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export default function Home() {
  return <main>
    <div className="topline">BELLA PRATAPGARH · UTTAR PRADESH <span>CRAFTED WITH TRUST & TRADITION</span></div>
    <header className="nav wrap">
      <Link href="/" className="brand"><span className="brand-mark">GP<span>&</span>S</span><span className="brand-name">GYAN PRAKASH <small>& SONS JEWELLERS</small></span></Link>
      <nav><a href="#collections">Collections</a><a href="#legacy">Our Legacy</a><a href="#gallery">Gallery</a><a href="#visit">Visit Us</a></nav>
      <a className="nav-cta" href={WA} target="_blank" rel="noreferrer">Enquire <ArrowUpRight size={15}/></a>
      <button className="menu" aria-label="Menu"><Menu/></button>
    </header>

    <section className="hero">
      <Image src={demo("photo-1617038220319-276d3cfab638", 2200)} alt="Demo image of fine gold jewellery" fill priority sizes="100vw" className="hero-img"/>
      <div className="hero-shade"/>
      <div className="hero-content wrap">
        <p className="eyebrow"><span/> A HERITAGE OF ELEGANCE</p>
        <h1>Timeless beauty.<br/><i>Lasting trust.</i></h1>
        <p className="hero-copy">Discover jewellery that celebrates your story, your traditions and every moment worth remembering.</p>
        <div className="hero-actions"><a className="button gold" href="#collections">Explore collections <ArrowUpRight size={16}/></a><a className="text-link" href={WA} target="_blank" rel="noreferrer">Talk to our team <MessageCircle size={16}/></a></div>
        <div className="hero-foot"><span>01 — 04</span><span>DEMO VISUALS · TO BE REPLACED WITH ORIGINAL PHOTOGRAPHY</span></div>
      </div>
    </section>

    <section className="intro wrap" id="legacy">
      <div className="section-label">01 / OUR LEGACY</div>
      <div><p className="eyebrow dark">A NAME BUILT ON TRUST</p><h2>Tradition in every detail.<br/><i>Trust in every relationship.</i></h2></div>
      <div className="intro-copy"><p>For generations, jewellery has been more than an adornment — it is a part of our most meaningful memories. At Gyan Prakash & Sons Jewellers, we celebrate that connection through timeless design and a commitment to customer trust.</p><span className="gold-rule"/></div>
    </section>

    <section className="collections section-pad" id="collections">
      <div className="wrap">
        <div className="section-head"><div><p className="eyebrow dark">CURATED FOR YOU</p><h2>Explore our <i>collections</i></h2></div><p>Find a piece that feels unmistakably yours.</p></div>
        <div className="collection-grid">{collections.map((item, i) => <a className="collection-card" href={WA} target="_blank" rel="noreferrer" key={item.name}>
          <div className="collection-photo"><Image src={demo(item.image, 900)} alt={`Demo ${item.name.toLowerCase()} photography`} fill sizes="(max-width: 700px) 100vw, 50vw"/><span className="card-number">0{i+1}</span><span className="card-arrow"><ArrowUpRight/></span></div>
          <div className="collection-meta"><div><h3>{item.name}</h3><p>{item.note}</p></div><span>ENQUIRE</span></div>
        </a>)}</div>
      </div>
    </section>

    <section className="statement" id="gallery">
      <Image src={demo("photo-1605100804763-247f67b3557e", 1800)} alt="Demo jewellery detail photography" fill sizes="100vw"/>
      <div className="statement-overlay"/>
      <div className="statement-copy"><p className="eyebrow">THE ART OF MEANINGFUL GIFTING</p><h2>Made to be cherished.<br/><i>Made to be remembered.</i></h2><a className="button outline" href={WA} target="_blank" rel="noreferrer">Enquire about a design <ArrowUpRight size={16}/></a></div>
    </section>

    <section className="values wrap">
      <div className="section-label">02 / THE GP&S PROMISE</div>
      <div className="value"><Gem/><h3>Timeless designs</h3><p>Styles for celebrations, milestones and everyday elegance.</p></div>
      <div className="value"><ShieldCheck/><h3>Customer trust</h3><p>A relationship built on care, service and lasting confidence.</p></div>
      <div className="value"><Sparkles/><h3>Personal attention</h3><p>Visit us and let our team help you explore the collection.</p></div>
    </section>

    <section className="visit section-pad" id="visit"><div className="wrap visit-grid">
      <div><p className="eyebrow">WE LOOK FORWARD TO WELCOMING YOU</p><h2>Come visit<br/><i>our showroom.</i></h2>
        <p className="address"><MapPin size={18}/> Punjabi Market, Nayi Basti, Bela Pratapgarh,<br/> Uttar Pradesh – 230001<br/><small>Near Subhash Park, Kifayat Ullah Road</small></p>
        <div className="visit-actions"><a className="button gold" href={MAP} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16}/></a><a className="button outline" href={WA} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp us</a></div>
      </div>
      <a className="map-card" href={MAP} target="_blank" rel="noreferrer"><div className="map-pattern"><MapPin size={38}/><span>GYAN PRAKASH & SONS JEWELLERS</span><small>BELA PRATAPGARH · 230001</small></div><div className="map-bottom"><span>OPEN LOCATION IN GOOGLE MAPS</span><ArrowUpRight/></div></a>
    </div></section>

    <footer><div className="wrap footer-main"><div className="brand footer-brand"><span className="brand-mark">GP<span>&</span>S</span><span className="brand-name">GYAN PRAKASH <small>& SONS JEWELLERS</small></span></div><p>A legacy of elegance, built on trust.</p><a href={WA} target="_blank" rel="noreferrer"><MessageCircle size={17}/> +91 98393 29220</a><a href={MAP} target="_blank" rel="noreferrer"><MapPin size={17}/> Bela Pratapgarh, UP</a></div><div className="footer-bottom wrap"><span>© {new Date().getFullYear()} Gyan Prakash & Sons Jewellers</span><span>Website concept by Dev By Studio</span><Link href="/admin">Admin</Link></div></footer>
    <a className="floating-wa" href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry"><MessageCircle/></a>
  </main>;
}