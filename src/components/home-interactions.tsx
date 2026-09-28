"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";

type Booking = { treatment?: string; location?: string; doctor?: string };
type DialogData = { title: string; content: ReactNode };
const InteractionContext = createContext<{
  open: (data: DialogData) => void;
  close: () => void;
  booking: Booking;
  selectBooking: (selection: Booking) => void;
} | null>(null);
function useInteractions() {
  const context = useContext(InteractionContext);
  if (!context) throw new Error("HomeInteractions provider is required");
  return context;
}

export function HomeInteractions({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DialogData | null>(null);
  const [booking, setBooking] = useState<Booking>({});
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const lastTrigger = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!data || !dialog.current) return;
    const element = dialog.current;
    if (!element.open) element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [data]);
  function close() {
    const wasOpen = dialog.current?.open;
    dialog.current?.close();
    setData(null);
    if (wasOpen) lastTrigger.current?.focus();
  }
  return <InteractionContext.Provider value={{
    open: (value) => { if (!dialog.current?.open) lastTrigger.current = document.activeElement as HTMLElement; setData(value); },
    close, booking, selectBooking: (selection) => setBooking((current) => ({ ...current, ...selection })),
  }}>
    {children}
    <dialog ref={dialog} className="content-dialog" aria-labelledby={titleId} onCancel={(event) => { event.preventDefault(); close(); }} onClose={() => { setData(null); lastTrigger.current?.focus(); }} onClick={(event) => {
      if (event.target !== event.currentTarget) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
    }}>
      <button type="button" className="dialog-close" aria-label="Close dialog" onClick={close}>×</button>
      <h2 id={titleId}>{data?.title}</h2>
      <div className="dialog-content">{data?.content}</div>
    </dialog>
  </InteractionContext.Provider>;
}

function ContactLinks() {
  return <div className="dialog-actions"><a className="arrow-button" href="tel:+918026088000">Call 080 2608 8000</a><a className="outline-button" href="mailto:care@nethradhama.org">Email the care team</a></div>;
}

export function InfoButton({ title, children, content, className = "text-button" }: { title: string; children: ReactNode; content: ReactNode; className?: string }) {
  const { open } = useInteractions();
  return <button type="button" className={className} onClick={() => open({ title, content })}>{children}</button>;
}

export function ContactButton({ title = "Contact Nethradhama", children, className = "text-button" }: { title?: string; children: ReactNode; className?: string }) {
  return <InfoButton title={title} className={className} content={<><p>Contact the hospital team for {title.toLowerCase().replace("contact nethradhama", "appointments and enquiries")}.</p><ContactLinks /></>}>{children}</InfoButton>;
}

export function BookingLink({ children, className, treatment, location, doctor }: Booking & { children: ReactNode; className?: string }) {
  const { selectBooking, close } = useInteractions();
  return <a className={className} href="#appointment" onClick={() => { selectBooking({ ...(treatment ? { treatment } : {}), ...(location ? { location } : {}), ...(doctor ? { doctor } : {}) }); close(); }}>{children}</a>;
}

export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const element = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !element.current) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) { setDisplay(value); return; }
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1400, 1);
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: .5 });
    observer.observe(element.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <span ref={element} className="animated-counter" role="img" aria-label={`${value}${suffix}`} data-count={value}><span aria-hidden="true">{display}{suffix}</span></span>;
}

const concerns = ["Cataract care", "LASIK & SMILE", "Retina", "Glaucoma", "Cornea", "Children's eye care", "I am not sure"];
const hospitalNames = ["Jayanagar", "Rajajinagar", "Indiranagar", "Whitefield"];
export function AppointmentForm() {
  const { booking, selectBooking, open } = useInteractions();
  const [consultation, setConsultation] = useState("");
  return <form className="appointment-form" onSubmit={(event) => {
    event.preventDefault();
    const details = { treatment: booking.treatment || "", location: booking.location || "", consultation, doctor: booking.doctor };
    open({ title: "Your appointment enquiry", content: <AppointmentEnquiry details={details} /> });
  }}>
    <h3>♙ &nbsp; What do you need help with?</h3>
    <label className="full-field"><span className="sr-only">Concern or treatment</span><select name="treatment" required value={booking.treatment || ""} onChange={(event) => selectBooking({ treatment: event.target.value })}><option value="" disabled>Choose a concern or treatment</option>{concerns.map((item) => <option key={item}>{item}</option>)}</select></label>
    <div className="form-grid">
      <label><span>Preferred location</span><select name="location" required value={booking.location || ""} onChange={(event) => selectBooking({ location: event.target.value })}><option value="" disabled>Choose a hospital</option>{hospitalNames.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label><span>Type of consultation</span><select name="consultation" required value={consultation} onChange={(event) => setConsultation(event.target.value)}><option value="" disabled>Select consultation type</option><option>In-person</option><option>Video consultation</option></select></label>
    </div>
    {booking.doctor && <p className="selected-doctor">Preferred doctor: {booking.doctor} <button type="button" className="text-button" onClick={() => selectBooking({ doctor: undefined })}>Clear</button></p>}
    <button type="submit" className="form-submit">▣ &nbsp; Enquire about appointments</button>
  </form>;
}
function AppointmentEnquiry({ details }: { details: { treatment: string; location: string; consultation: string; doctor?: string } }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const summary = `Appointment enquiry\nConcern: ${details.treatment}\nHospital: ${details.location}\nConsultation: ${details.consultation}${details.doctor ? `\nPreferred doctor: ${details.doctor}` : ""}`;
  return <><p>Contact the care team to check availability and confirm your appointment. No appointment has been booked yet.</p><dl className="booking-summary"><dt>Concern</dt><dd>{details.treatment}</dd><dt>Hospital</dt><dd>{details.location}</dd><dt>Consultation</dt><dd>{details.consultation}</dd>{details.doctor && <><dt>Preferred doctor</dt><dd>{details.doctor}</dd></>}</dl><div className="dialog-actions"><a className="arrow-button" href={`mailto:care@nethradhama.org?subject=${encodeURIComponent(`Appointment enquiry — ${details.location}`)}&body=${encodeURIComponent(summary)}`}>Email this enquiry</a><a className="outline-button" href="tel:+918026088000">Call the care team</a><button type="button" className="outline-button" onClick={async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setCopyError(false); } catch { setCopyError(true); } }}>Copy details</button></div><p role="status">{copied ? "Enquiry details copied." : copyError ? "Copy is unavailable in this browser. You can select the details above or use Email this enquiry." : ""}</p></>;
}

export function AboutTabs({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const tabs = ["About us", "Milestones", "Awards"];
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return <><div className="about-tabs" role="tablist" aria-label="About Nethradhama">{tabs.map((tab, index) => <button type="button" role="tab" key={tab} id={`${base}-tab-${index}`} aria-controls={`${base}-panel-${index}`} aria-selected={active === index} tabIndex={active === index ? 0 : -1} ref={(element) => { refs.current[index] = element; }} onClick={() => setActive(index)} onKeyDown={(event) => {
    const next = event.key === "ArrowRight" ? (index + 1) % tabs.length : event.key === "ArrowLeft" ? (index + tabs.length - 1) % tabs.length : event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : null;
    if (next === null) return; event.preventDefault(); setActive(next); refs.current[next]?.focus();
  }}>{tab}</button>)}</div>
    {tabs.map((tab, index) => <div role="tabpanel" key={tab} id={`${base}-panel-${index}`} aria-labelledby={`${base}-tab-${index}`} hidden={active !== index} tabIndex={0}>
      {index === 0 ? children : <div className="about-extra-panel"><p className="eyebrow">{tab}</p><h2>{index === 1 ? "A Journey Dedicated To Better Vision." : "A Commitment To Quality Eye Care."}</h2>{index === 1 ? <div className="milestone-grid"><article><strong>1994</strong><p>Serving patients with specialist eye care.</p></article><article><strong>30+ years</strong><p>Clinical education, quality improvement and investment in eye-care technology.</p></article></div> : <><p>The homepage highlights NABH accreditation and over 60 national and international awards.</p><p>Contact the hospital for its current accreditation details and award records.</p><ContactLinks /></>}</div>}
    </div>)}
  </>;
}

type TreatmentRow = string[];
export function TreatmentDirectoryButton({ treatments }: { treatments: TreatmentRow[] }) {
  return <InfoButton className="arrow-button" title="Explore our treatments" content={<div className="detail-directory">{treatments.map(([, title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p><BookingLink className="outline-button" treatment={title}>Enquire about {title}</BookingLink></article>)}</div>}>View all treatments <b>→</b></InfoButton>;
}

const doctors = [
  { name: "Prof. Dr. Sri Ganesh", role: "Chairman & Managing Director, Phaco & Refractive Consultant", image: "doctor-one", concern: "Cataract care" },
  { name: "Dr. Suman Shree Ramaswamy", role: "CEO & Director, HOD Anaesthesiology", image: "doctor-two", concern: "I am not sure" },
  { name: "Dr. Supriya Sriganesh", role: "Executive Director, Phaco & Refractive Surgeon", image: "doctor-three", concern: "LASIK & SMILE" },
];
function DoctorDetails({ doctor }: { doctor: typeof doctors[number] }) {
  return <><p>{doctor.role}</p><p>Choose your preferred hospital and consultation type to enquire about an appointment with {doctor.name}.</p><BookingLink className="arrow-button" doctor={doctor.name} treatment={doctor.concern}>Enquire about an appointment →</BookingLink></>;
}
export function DoctorCards() {
  const { open } = useInteractions();
  return <div className="doctor-grid">{doctors.map((doctor) => <article key={doctor.name} className={`doctor-card ${doctor.image}`}><div><b>{doctor.name.toUpperCase()}</b><span>{doctor.role}</span><button type="button" className="profile-button" onClick={() => open({ title: doctor.name, content: <DoctorDetails doctor={doctor} /> })}>View Profile →<span className="sr-only"> {doctor.name}</span></button></div></article>)}</div>;
}
export function TeamButton() {
  return <InfoButton className="arrow-button" title="Meet the specialists" content={<div className="detail-directory">{doctors.map((doctor) => <article key={doctor.name}><h3>{doctor.name}</h3><DoctorDetails doctor={doctor} /></article>)}</div>}>View All Team</InfoButton>;
}

export function HospitalLocations({ locations }: { locations: string[][] }) {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "Other cities" ? [] : locations;
  return <><div className="section-heading"><div><p className="eyebrow"><span />Our hospitals</p><h2>Find Nethradhama Near You.</h2><p>Compare operating hours, contact details and directions before you visit.</p></div><div className="location-filter" role="group" aria-label="Filter hospitals">{["All", "Bengaluru", "Other cities"].map((city) => <button type="button" key={city} aria-pressed={filter === city} onClick={() => setFilter(city)}>{city}</button>)}</div></div><p className="sr-only" role="status">{filtered.length} hospitals shown for {filter}.</p><div className="location-grid">{filtered.map(([tag, title, address, hours, image]) => <article className="location-card" key={title}><div role="img" aria-label={`Nethradhama ${title} hospital`} style={{ backgroundImage: `url(${image})` }} /><div><b className="location-tag">{tag}</b><h3>{title}</h3><p>{address}</p><small>◷ &nbsp; {hours}</small><footer><a href="tel:+918026088000">☎ &nbsp; Call</a><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Nethradhama ${title} ${address}`)}`} target="_blank" rel="noreferrer">⌖ &nbsp; Directions</a><BookingLink className="book-link" location={title}>▣ &nbsp; Book</BookingLink></footer></div></article>)}</div>{!filtered.length && <div className="empty-state"><h3>No other-city hospitals are listed yet.</h3><p>The current directory contains four Bengaluru locations. Contact the team for help finding a centre.</p><button type="button" className="outline-button" onClick={() => setFilter("All")}>Show all hospitals</button></div>}</>;
}

const stories = [
  { name: "Ramesh K.", age: "62 years", title: "I'm so glad I chose Nethradhama", text: "Approaching 60, I was worried about my cataract surgery. Nethradhama made the entire process seamless—from consultation to post-surgery care. The doctors explained everything clearly and I felt supported at every step. My vision is better than I imagined.", face: "face-one" },
  { name: "Priya S.", age: "45 years", video: true },
  { name: "Suresh M.", age: "38 years", title: "If you care about your eyes, Nethradhama is a no-brainer", text: "I am beyond impressed with my LASIK experience. The technology they use, the way results were explained, and the follow-up care were all outstanding. I now see clearly without glasses for the first time in 20 years.", face: "face-two" },
];
export function Testimonials() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [visible, setVisible] = useState(true);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const { open } = useInteractions();
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => { setReducedMotion(motion.matches); if (motion.matches) setAutoplay(false); };
    updateMotion();
    motion.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .2 });
    if (container.current) observer.observe(container.current);
    const media = matchMedia("(max-width: 900px)");
    const update = () => setMobile(media.matches);
    update(); media.addEventListener("change", update);
    const visibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => { observer.disconnect(); motion.removeEventListener("change", updateMotion); media.removeEventListener("change", update); document.removeEventListener("visibilitychange", visibility); };
  }, []);
  useEffect(() => {
    if (!autoplay || reducedMotion || hovered || focused || !visible || !inView) return;
    const timer = setInterval(() => setActive((current) => (current + 1) % stories.length), 5000);
    return () => clearInterval(timer);
  }, [autoplay, reducedMotion, hovered, focused, visible, inView]);
  const move = (direction: number) => { setAutoplay(false); setActive((current) => (current + direction + stories.length) % stories.length); };
  return <div ref={container} className="testimonial-carousel" role="region" aria-roledescription="carousel" aria-label="Patient testimonials" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocus={() => setFocused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocused(false); }} onKeyDown={(event) => { if (event.altKey || event.ctrlKey || event.metaKey) return; if (event.key === "ArrowRight") { event.preventDefault(); move(1); } if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } }}>
    <div className="section-heading"><div><p className="eyebrow"><span />Testimonial</p><h2>What Personalised Eye Care Looks Like.</h2></div><div className="slider-buttons"><button type="button" aria-label="Previous testimonial" onClick={() => move(-1)}>←</button><button type="button" aria-label="Next testimonial" onClick={() => move(1)}>→</button></div></div>
    <div className="stories-grid" onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }} onTouchCancel={() => { touchStart.current = null; }} onTouchEnd={(event) => { if (!touchStart.current) return; const dx = event.changedTouches[0].clientX - touchStart.current.x; const dy = event.changedTouches[0].clientY - touchStart.current.y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1); touchStart.current = null; }}>
      {stories.map((_, offset) => { const index = (active + offset) % stories.length; const story = stories[index]; return <article key={`${active}-${story.name}`} hidden={mobile && offset !== 0} className={story.video ? "story-video" : ""} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${stories.length}: ${story.name}`}>
        {story.video ? <button type="button" className="video-preview-button" aria-label="Open Priya's video preview" onClick={() => open({ title: "Priya S. — video preview", content: <><Image className="video-poster" src="/images/patient-story.webp" alt="Priya's patient story preview" width={538} height={568} /><p>The testimonial video is not available yet. This is the supplied preview image.</p></> })}><span className="video-status">Video preview</span></button> : <><b className="stars" aria-label="5 out of 5 stars">★★★★★</b><h3>{story.title}</h3><p>{story.text}</p><footer><span className={`mini-face ${story.face}`} /><b>{story.name}<small>{story.age}</small></b></footer></>}
      </article>; })}
    </div>
    <div className="carousel-bottom"><div className="carousel-dots" role="group" aria-label="Choose a testimonial">{stories.map((story, index) => <button type="button" key={story.name} aria-label={`Show ${story.name}'s testimonial`} aria-pressed={active === index} onClick={() => { setAutoplay(false); setActive(index); }} />)}</div><span className="carousel-status" aria-live={autoplay ? "off" : "polite"}>{active + 1} / {stories.length}</span><button type="button" className="autoplay-button" aria-pressed={autoplay} disabled={reducedMotion} onClick={() => setAutoplay(!autoplay)}>{autoplay ? "Pause slideshow" : "Play slideshow"}</button></div>
  </div>;
}

export function FaqAccordion({ items }: { items: string[][] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return <div className="faq-list" aria-label="Frequently asked questions">
    {items.map(([question, answer], index) => {
      const isOpen = openIndex === index;
      const triggerId = `${base}-trigger-${index}`;
      const panelId = `${base}-panel-${index}`;
      return <div className="faq-item" key={question}>
        <h3>
          <button type="button" className="faq-trigger" id={triggerId} aria-expanded={isOpen} aria-controls={panelId} ref={(element) => { refs.current[index] = element; }} onClick={() => setOpenIndex(isOpen ? null : index)} onKeyDown={(event) => {
            const next = event.key === "ArrowDown" ? (index + 1) % items.length : event.key === "ArrowUp" ? (index + items.length - 1) % items.length : event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : null;
            if (next === null) return; event.preventDefault(); refs.current[next]?.focus();
          }}><span>{question}</span><i className="faq-icon" aria-hidden="true" /></button>
        </h3>
        <div className="faq-panel" id={panelId} role="region" aria-labelledby={triggerId} data-open={isOpen || undefined}>
          <div className="faq-panel-inner"><p>{answer}</p></div>
        </div>
      </div>;
    })}
  </div>;
}

export function AppDetailsButton({ children, className = "app-button", platform }: { children: ReactNode; className?: string; platform?: string }) {
  return <InfoButton className={className} title={platform ? `${platform} download` : "The Nethradhama app"} content={<><p>The app preview includes appointment booking, reports and video consultations.</p><p>{platform ? `The ${platform} download link has not been provided yet.` : "App download links are not available yet."} Contact the care team for app access.</p><ContactLinks /></>}>{children}</InfoButton>;
}
export function InsuranceButton({ children, className = "text-button" }: { children: ReactNode; className?: string }) {
  return <InfoButton title="Insurance & cashless support" className={className} content={<><p>Check eligibility and required documentation with the hospital before your appointment.</p><p>The insurer list and cashless approval details are not available on this page. Contact the care team with your policy details to confirm coverage.</p><ContactLinks /></>}>{children}</InfoButton>;
}
export function ArticleButton({ title, children, className = "outline-button" }: { title: string; children: ReactNode; className?: string }) {
  return <InfoButton title={title} className={className} content={<><p className="eyebrow">Article preview</p><p>This page currently includes the article heading and preview only. The full article has not been added yet.</p><p>For questions about your eye care or appointment, contact the hospital team.</p><ContactLinks /></>}>{children}</InfoButton>;
}
export function PolicyButton({ policy }: { policy: "Privacy" | "Terms" }) {
  return <InfoButton title={policy === "Privacy" ? "Privacy policy" : "Terms of use"} content={<><p>The hospital&apos;s {policy === "Privacy" ? "privacy policy" : "terms of use"} has not been supplied for this prototype.</p><p>The appointment enquiry form does not submit a booking to a server. Email and telephone actions open your device&apos;s corresponding app.</p><ContactLinks /></>}>{policy}</InfoButton>;
}
export function MobileMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  return <details ref={ref} className="mobile-menu" onKeyDown={(event) => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }}><summary aria-label="Open navigation menu">☰</summary><div>{[["Treatments", "treatments"], ["Doctors", "doctors"], ["Locations", "locations"], ["Patient information", "faq"], ["About", "about"], ["Book appointment", "appointment"]].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => { if (ref.current) ref.current.open = false; }}>{label}</a>)}</div></details>;
}
export function MainNavigation() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-10% 0px -60% 0px", threshold: 0 });
    ["treatments", "doctors", "locations", "faq", "about"].forEach((id) => { const node = document.getElementById(id); if (node) observer.observe(node); });
    return () => observer.disconnect();
  }, []);
  return <nav aria-label="Main navigation">{[["Treatments", "treatments"], ["Doctors", "doctors"], ["Locations", "locations"], ["Patient information", "faq"], ["About", "about"]].map(([label, id]) => <a key={id} className={active === id ? "active" : ""} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setActive(id)}>{label}</a>)}</nav>;
}
