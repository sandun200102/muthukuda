import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ChevronLeft, ChevronRight, Menu, X, Facebook, Instagram } from 'lucide-react';
import Reveal from './components/Reveal';
import RoomShowcase from './components/RoomShowcase';
import content from './content.json';
import './index.css';

const homeServiceIds = new Set([
  'service-1', 'service-2', 'service-3', 'service-4', 'service-5', 'service-6'
]);

const links = [
  ['Home', '/'], ['About Us', '/about'], ['Services', '/services'],
  ['Projects', '/projects'], ['Contact Us', '/contact']
];
const path = location.pathname.replace(/\/$/, '') || '/';
const email = 'info@muthukudaconstruction.lk';
const phone = '+94717316892';
const asset = file => '/' + file;
const photo = file => asset('assets/' + file + '.webp');

function Brand() {
  return <a className="brand construction-brand" href="/"><span className="brand-symbol"><img src="/mark.png" alt="" /></span><span>Muthukuda<small>ENGINEERING & CONSTRUCTION</small></span></a>;
}

function Navigation({ close, className }) {
  return <nav className={className} aria-label={className === 'footer-links' ? 'Footer' : 'Main'}>
    {links.map(([label, href]) => <a key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={close}>{label}</a>)}
  </nav>;
}

function Header() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(window.scrollY > 40);
  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', sync, { passive: true });
    return () => window.removeEventListener('scroll', sync);
  }, []);
  return <header className={'site-header' + (scrolled ? ' solid-header scrolled' : '')}
    onKeyDown={event => { if (event.key === 'Escape') setMenu(false); }}>
    <div className="nav-inner"><Brand /><Navigation className="desktop-nav" />
      <a className="gold-btn nav-book" href="/contact">Get a Quote</a>
      <button className="mobile-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
    </div>
    {menu && <Navigation close={() => setMenu(false)} className="mobile-menu mobile-liquid-menu" />}
  </header>;
}

function Hero() {
  const video = useRef(null);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      if (motion.matches) video.current.pause();
      else video.current.play().catch(() => {});
    };
    sync();
    motion.addEventListener('change', sync);
    return () => motion.removeEventListener('change', sync);
  }, []);
  return <section className="hero construction-hero" style={{ backgroundImage: 'url(' + photo('hero') + ')' }}>
    <video ref={video} className="hero-video" src="/vid1.mp4" poster={photo('hero')} muted loop playsInline preload="metadata" aria-hidden="true" />
    <div className="hero-shade" />
    <div className="hero-inner"><div className="hero-copy"><div className="eyebrow light"><span />Kandy, Sri Lanka<span /></div>
      <h1>Your Dream<br />Home</h1><p>Residential and commercial construction, from the first design to the final finish.</p>
      <div className="construction-actions"><a className="hero-action hero-explore" href="/projects">Explore Projects</a><a className="hero-action hero-quote" href="/contact">Get a Quote</a></div>
    </div></div>
    <dl className="hero-stats" aria-label="Company highlights">
      <div><dt>Established</dt><dd>2018</dd></div>
      <div><dt>Completed projects</dt><dd>50+</dd></div>
      <div><dt>Construction services</dt><dd>Islandwide</dd></div>
    </dl>
  </section>;
}

function Banner({ name, image }) {
  return <section className="construction-banner" style={{ backgroundImage: 'linear-gradient(115deg,#001734ee,#164977b8 65%,#2869a260), url(' + photo(image) + ')' }}>
    <div className="section"><div className="eyebrow light">Muthukuda Constructions</div><h1>{name}</h1></div>
  </section>;
}

const storyPhotos = ['story', 'hero-2', 'hero-3', 'hero-4'];

function StorySlideshow() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    const sync = () => {
      window.clearInterval(timer);
      if (!motion.matches) {
        timer = window.setInterval(() => setCurrent(index => (index + 1) % storyPhotos.length), 1000);
      }
    };
    sync();
    motion.addEventListener('change', sync);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener('change', sync);
    };
  }, []);

  return <div className="story-slideshow" role="img" aria-label="Muthukuda construction portfolio">
    {storyPhotos.map((file, index) => (
      <img key={file} className={index === current ? 'is-current' : undefined} src={photo(file)} alt="" />
    ))}
  </div>;
}

function About({ full = false }) {
  return <>
    <section className="section about-section">
      <Reveal className="about-photo"><StorySlideshow /><div className="photo-caption">Since 2018</div></Reveal>
      <Reveal className="about-copy"><div className="section-label">Our story</div><h2>Building across Sri Lanka</h2>
        {(full ? [content.story, ...content.intro] : content.intro).map(text => <p key={text}>{text}</p>)}
        {full ? <ul className="construction-list"><li>Construction specialists</li><li>Attention to detail on site</li><li>Design and planning support</li><li>24/7 assistance</li></ul> : <a className="outline-btn" href="/about">About Muthukuda</a>}
      </Reveal>
    </section>
    {full && <section className="section"><Reveal className="section-heading"><h2>Supply Chain</h2></Reveal><Reveal><ul className="supplier-list">{content.brands.map(brand => <li key={brand}>{brand}</li>)}</ul></Reveal></section>}
  </>;
}

function Services({ full = false }) {
  const selected = full ? content.services : content.services.filter(service => homeServiceIds.has(service.id));
  return <section className="section rooms-section construction-services"><Reveal className="section-heading"><div className="section-label">Design and construction</div><h2>Our Services</h2></Reveal>
    <div className="room-grid">{selected.map(service => <Reveal key={service.id}><article id={service.id} className="room-card construction-card"><div className="room-image"><img src={asset(service.image)} alt="" loading="lazy" /></div><div className="room-info"><h3>{service.title}</h3><p>{service.text}</p>{!full && <a className="outline-btn" href={'/services#' + service.id}>View Service</a>}</div></article></Reveal>)}</div>
    {full && <Reveal className="technical"><h3>Technical and approval support</h3><p>Structural design, bills of quantities (BOQ), cost estimates and council approvals.</p></Reveal>}
  </section>;
}

function ProjectGallery({ project, close }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const move = step => setIndex(current => (current + step + project.images.length) % project.images.length);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  return <dialog ref={dialog} className="construction-dialog" aria-labelledby="project-title" onCancel={event => { event.preventDefault(); close(); }}
    onKeyDown={event => { if (event.key === 'ArrowLeft') move(-1); if (event.key === 'ArrowRight') move(1); }}>
    <header><div><div className="section-label">{project.status}</div><h2 id="project-title">{project.name}</h2></div><button type="button" aria-label="Close gallery" onClick={close}><X /></button></header>
    <img src={asset(project.images[index])} alt={project.name + ', photograph ' + (index + 1)} />
    <div className="gallery-controls"><button onClick={() => move(-1)} aria-label="Previous photograph"><ChevronLeft /></button><span aria-live="polite">{index + 1} / {project.images.length}</span><button onClick={() => move(1)} aria-label="Next photograph"><ChevronRight /></button></div>
  </dialog>;
}

function Projects({ full = false }) {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const projects = full ? content.projects.filter(project => filter === 'All' || project.status === filter) : content.projects.slice(0, 6);
  return <section className="section rooms-section">
    <Reveal className="section-heading"><div className="section-label">Portfolio</div><h2>Our Projects</h2></Reveal>
    {full && <div className="project-filters">{['All', 'Ongoing', 'Completed'].map(label => <button className="outline-btn" type="button" key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label} Projects</button>)}<span role="status">{projects.length} projects</span></div>}
    <div className="room-grid">{projects.map(project => <Reveal key={project.images[0]}><article className="room-card construction-card"><button type="button" onClick={() => setActive(project)} className="project-open">
      <span className="room-image"><img src={asset(project.images[0])} alt="" loading="lazy" /></span>
      <span className="room-info"><small className="section-label">{project.status}</small><span className="project-name">{project.name}</span><span className="project-label">View Photos</span></span>
    </button></article></Reveal>)}</div>
    {!full && <div className="projects-more"><a className="gold-btn" href="/projects">View All Projects</a></div>}
    {active && <ProjectGallery project={active} close={() => setActive(null)} />}
  </section>;
}

function Reviews() {
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovered, setHovered] = useState(false);
  const count = content.reviews.length;
  const review = content.reviews[index];

  useEffect(() => {
    if (!autoplay || hovered) return;
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % count), 2000);
    return () => window.clearTimeout(timer);
  }, [autoplay, count, hovered, index]);

  return <section className="section reviews-section"><Reveal className="section-heading"><div className="section-label">Client feedback</div><h2>What Clients Say</h2></Reveal>
    <Reveal className="review-card construction-review">
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <div aria-live={autoplay && !hovered ? 'off' : 'polite'}>
          <div key={index} className="review-slide"><span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span>{review.text && <p>{review.text}</p>}<strong>{review.name}</strong></div>
        </div>
        <div className="gallery-controls">
          <button type="button" onClick={() => setIndex(current => (current + count - 1) % count)} aria-label="Previous review"><ChevronLeft /></button>
          <div className="review-playback"><span>{index + 1} / {count}</span><button type="button" onClick={() => setAutoplay(value => !value)}>{autoplay ? 'Pause reviews' : 'Play reviews'}</button></div>
          <button type="button" onClick={() => setIndex(current => (current + 1) % count)} aria-label="Next review"><ChevronRight /></button>
        </div>
      </div>
    </Reveal>
  </section>;
}

function Contact() {
  const directions = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Muthukuda Engineering and Construction (Pvt) Ltd, No. 629, Halloluwa Road, Peradaniya, Sri Lanka');

  function draft(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const service = values.get('service');
    const projectLocation = values.get('location').trim();
    const body = [
      'Hello Muthukuda Constructions,',
      '',
      values.get('message').trim(),
      '',
      'Name: ' + values.get('name').trim(),
      'Email: ' + values.get('email').trim(),
      ...(values.get('phone').trim() ? ['Phone: ' + values.get('phone').trim()] : []),
      ...(projectLocation ? ['Project location: ' + projectLocation] : [])
    ].join('\r\n');
    const subject = 'Project enquiry: ' + service;
    location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  return <section className="section contact-section">
    <Reveal className="contact-intro">
      <h2>Let’s discuss your project</h2>
      <p>Planning a new home, a commercial development or a renovation? Tell us where you’re building, what you have in mind and when you’d like to start. Our team can discuss the scope of work and what’s needed to prepare a quote.</p>
    </Reveal>
    <div className="contact-luxury construction-contact">
      <Reveal className="contact-panel">
        <h3>Request a quote</h3>
        <p>Share a few details so we can understand your enquiry.</p>
        <form className="construction-form" onSubmit={draft}>
          <label>Full name<input name="name" autoComplete="name" required /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
          <label>Phone <small>(optional)</small><input name="phone" type="tel" autoComplete="tel" /></label>
          <label>Project location <small>(optional)</small><input name="location" placeholder="Town or district" /></label>
          <label className="wide">Service<select name="service" defaultValue="" required>
            <option value="" disabled>Select a service</option>
            {content.services.map(service => <option key={service.id}>{service.title}</option>)}
            <option>Other enquiry</option>
          </select></label>
          <label className="wide">Project details<textarea name="message" rows="5" placeholder="Tell us about the work, your intended timeline and any plans you already have." required /></label>
          <button className="gold-btn" type="submit">Open Email Draft</button>
          <p className="wide contact-form-note">Review and send the draft from your email app.</p>
        </form>
      </Reveal>
      <Reveal className="office contact-panel">
        <h3>Contact our team</h3>
        <dl>
          <dt>Call</dt><dd><a href={'tel:' + phone}>+94 71 731 6892</a></dd>
          <dt>Email</dt><dd><a href={'mailto:' + email}>{email}</a><br /><a href="mailto:muthukudaconstruction@gmail.com">muthukudaconstruction@gmail.com</a></dd>
          <dt>Office address</dt><dd>No. 629, Halloluwa Road, Peradaniya</dd>
          <dt>Office hours</dt><dd>Monday–Saturday, 8:30 am–5:30 pm</dd>
        </dl>
        <a className="outline-btn" href={directions}>Get Directions</a>
      </Reveal>
    </div>
    <Reveal className="construction-map contact-map">
      <h3>Find our office</h3>
      <iframe title="Muthukuda Constructions office map" src={content.map} loading="lazy" allowFullScreen />
    </Reveal>
  </section>;
}

function Quote() {
  return <section className="cta-section"><Reveal><h2>Tell Us What You Want to Build</h2><a className="gold-btn" href="/contact">Get a Quote</a></Reveal></section>;
}

function Home() {
  return <><Hero />
    <About /><RoomShowcase /><Services /><Projects /><Reviews /><Quote /></>;
}

function Footer() {
  return <footer className="footer construction-footer"><div className="construction-footer-inner">
    <div><Brand /><p>Residential and commercial construction in Sri Lanka.</p></div><Navigation className="footer-links" />
    <address>No. 629, Halloluwa Road, Peradaniya<br /><a href={'tel:' + phone}>+94 71 731 6892</a><br /><a href={'mailto:' + email}>{email}</a>
    <div className="construction-social"><a href="https://www.facebook.com/ASKMuthukudaarachchi" aria-label="Facebook"><Facebook size={20} /></a><a href="https://www.instagram.com/explore/locations/1079233842270985/muthukuda-engineering-construction-pvt-ltd/" aria-label="Instagram"><Instagram size={20} /></a></div></address>
    </div><div className="footer-bottom">2025 © All Rights Reserved | Muthukuda Constructions | Designed &amp; Developed by Silicon Radon Networks (Pvt) Ltd.</div></footer>;
}

function App() {
  const routes = {
    '/': <Home />,
    '/about': <><Banner name="About Us" image="about" /><About full /><Quote /></>,
    '/services': <><Banner name="Our Services" image="services" /><Services full /><Quote /></>,
    '/projects': <><Banner name="Our Projects" image="projects" /><Projects full /><Quote /></>,
    '/contact': <><Banner name="Contact Us" image="contact" /><Contact /></>
  };
  useEffect(() => {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView();
  }, []);
  return <><Header /><main>{routes[path] ?? <><Banner name="Page not found" image="hero" /><section className="section"><a className="gold-btn" href="/">Return Home</a></section></>}</main><Footer /></>;
}

createRoot(document.getElementById('root')).render(<App />);
