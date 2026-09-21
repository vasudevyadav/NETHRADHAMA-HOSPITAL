import Image from "next/image";

const treatments = [
  ["01", "Cataract care", "Evaluation, lens counselling and advanced cataract surgery options.", "cataract"],
  ["02", "LASIK & SMILE", "Personalised assessment for laser vision-correction procedures.", "lasik"],
  ["03", "Retina", "Diagnosis and specialist management for retinal conditions.", "retina"],
  ["04", "Glaucoma", "Screening, monitoring and treatment designed to protect sight.", "retina"],
  ["05", "Cornea", "Specialist care for corneal disease, injury and transplantation.", "cornea"],
  ["06", "Children's eye care", "Gentle diagnosis and treatment for paediatric and squint conditions.", "paediatric"],
];

const locations = [
  ["Centre of excellence", "Jayanagar", "256/14, Kanakapura Main Road, 7th Block, Jayanagar, Bangalore, Karnataka - 560070.", "Mon-Sat, 8:00 AM-9:00 PM", "/images/jayanagar.webp"],
  ["Bengaluru", "Rajajinagar", "30, 19th Main Road, 2nd Block Rajajinagar, Bangalore, Karnataka - 560010.", "Mon-Sat, 9:00 AM-8:00 PM", "/images/rajajinagar.webp"],
  ["Bengaluru", "Indiranagar", "29, 80 Feet Road, HAL 3rd STAGE, Indiranagar, Bangalore, Karnataka, India, 560075", "Mon-Sat, 8:30 AM-8:00 PM", "/images/indiranagar.webp"],
  ["Bengaluru", "Whitefield", "over A Ground Floor, 97, Survey No. 152, Road no 2, EPIP Industrial Area, Whitefield, Bengaluru", "Mon-Sat, 8:30 AM-8:00 PM", "/images/whitefield.webp"],
];

const faqs = [
  ["How do I choose the right eye specialist?", "Start with your symptom or known condition and preferred location. If you are unsure, select 'I am not sure' in the appointment form so the care team can guide you."],
  ["What should I bring to my first appointment?", "Bring your previous eye reports, current prescription glasses, medication list and any insurance documents. A family member is welcome to join you."],
  ["Do you offer video consultations?", "Yes. Video consultations are available for selected follow-ups and specialist reviews. Our care team will confirm eligibility when you book."],
  ["How should I prepare for cataract surgery?", "Your doctor will provide a personalised checklist. Plan transport home, share your medication history and follow the fasting instructions provided by the hospital."],
  ["What does a new patient need to know?", "You can arrive 15 minutes before your appointment for registration. Our coordinators will guide you through every step of your visit."],
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>;
}

function ArrowButton({ children, light = false, href = "#appointment" }: { children: React.ReactNode; light?: boolean; href?: string }) {
  return <a className={`arrow-button ${light ? "arrow-button-light" : ""}`} href={href}>{children}<b>→</b></a>;
}

export default function Home() {
  return (
    <div className="site-shell">
      <div className="top-strip"><span>Vision care par excellence · Serving patients since 1994</span><span>Enquiry: 080 2608 8000</span><a href="tel:+919845195898">☎ &nbsp; Eye emergency: +91 98451 95898</a></div>
      <header className="main-header">
        <a className="hospital-logo" href="#top"><Image src="/images/logo.webp" alt="Nethradhama Super Speciality Eye Hospital" width={302} height={44} priority /></a>
        <nav aria-label="Main navigation"><a className="active" href="#treatments">Treatments</a><a href="#doctors">Doctors</a><a href="#locations">Locations</a><a href="#faq">Patient information</a><a href="#about">About</a></nav>
        <a className="header-appointment" href="#appointment">▣ &nbsp; Book an appointment</a>
        <details className="mobile-menu"><summary aria-label="Open navigation menu">☰</summary><div><a href="#treatments">Treatments</a><a href="#doctors">Doctors</a><a href="#locations">Locations</a><a href="#faq">Patient information</a><a href="#appointment">Book appointment</a></div></details>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy"><Eyebrow>Specialist-led eye care in Karnataka</Eyebrow><h1>Advanced <em>Eye Care,</em><br />Built Around Your Life.</h1><p>From routine eye exams to cataract, retina, glaucoma and vision correction, find the right specialist and hospital without the uncertainty.</p><ArrowButton light href="#locations">Find a nearby hospital</ArrowButton></div>
          <div className="hero-visual" role="img" aria-label="Eye specialist explaining an examination to a patient and her family" />
        </section>
        <div className="quick-actions"><a href="#treatments"><span>▣</span><div><b>Explore a treatment</b><small>Understand your care options</small></div><i>→</i></a><a href="#doctors"><span>♙</span><div><b>Find a specialist</b><small>Search by concern and location</small></div><i>→</i></a><a href="#emergency"><span>♧</span><div><b>I need urgent eye care</b><small>Call the emergency team</small></div><i>→</i></a></div>

        <section className="appointment-section" id="appointment"><div className="appointment-copy"><Eyebrow>Appointments</Eyebrow><h2>Book The Right Care in<br />A Few Simple Steps.</h2><p>Tell us what you need first. You can choose a doctor—or let us match you with the right specialist.</p><div className="prototype-note">ⓘ <span>This is a design prototype. The final form should connect to Nethradhama&apos;s live appointment system.</span></div></div><form className="appointment-form" action="#appointment"><h3>♙ &nbsp; What do you need help with?</h3><label className="full-field"><span className="sr-only">Concern or treatment</span><select defaultValue=""><option value="" disabled>Choose a concern or treatment</option><option>Cataract care</option><option>LASIK & SMILE</option><option>Retina</option><option>Glaucoma</option><option>Cornea</option><option>Children&apos;s eye care</option><option>I am not sure</option></select></label><div className="form-grid"><label><span>Preferred location</span><select defaultValue=""><option value="" disabled>Choose a hospital</option><option>Jayanagar</option><option>Rajajinagar</option><option>Indiranagar</option><option>Whitefield</option></select></label><label><span>Type of consultation</span><select defaultValue=""><option value="" disabled>Select consultation type</option><option>In-person</option><option>Video consultation</option></select></label></div><button type="submit" className="form-submit">▣ &nbsp; See available appointments</button></form></section>

        <section className="about-section" id="about"><div className="about-tabs"><b>About us</b><span>Milestones</span><span>Awards</span></div><div className="about-grid"><div><Eyebrow>Who we are?</Eyebrow><h2>The Great Place for<br />Exceptional Eye Care</h2><p>For over 31+ years, Nethradhama Eye Hospital has combined clinical excellence, advanced technology, and compassionate care to protect the gift of sight. Our specialists provide trusted, patient-first eye care at every stage of life.</p><ArrowButton href="#about">Know More</ArrowButton><div className="about-stats"><span><b>◌</b><strong>5 lakhs+<small>Cataract Surgeries</small></strong></span><span><b>♙</b><strong>1 lakh+<small>Refractive Surgeries</small></strong></span></div></div><div className="chairman-image"><div><b>Prof. Dr. Sri Ganesh</b><span>Chairman &amp; MD</span></div></div></div></section>

        <section className="treatments-section" id="treatments"><div className="section-heading"><div><Eyebrow>Specialist services</Eyebrow><h2>Care For Every Stage Of Your Vision.</h2></div><ArrowButton href="#treatments">View all treatments</ArrowButton></div><div className="treatment-grid">{treatments.map(([num, title, desc, icon], index) => <a className={`treatment-card ${index === 0 ? "featured" : ""}`} href="#appointment" key={title}><span className="card-number">{num}</span><Image className="treatment-icon" src={`/images/${icon}.webp`} alt="" width={48} height={48} /><h3>{title}</h3><p>{desc}</p><b className="small-arrow">{index === 0 ? "Explore cataract care" : index === 1 ? "Explore vision correction" : index === 5 ? "Explore paediatric care" : `Explore ${title.toLowerCase()} care`} &nbsp; →</b></a>)}</div></section>

        <section className="why-section"><div><Eyebrow>Why Nethradhama</Eyebrow><h2>Built on specialist expertise, quality systems and compassionate care.</h2><p>Nethradhama&apos;s public record highlights a history of clinical education, quality improvement and investment in advanced eye-care technology.</p><ArrowButton>▣ &nbsp; Our story and quality journey</ArrowButton><small>*Accreditation and count claims must be revalidated by Nethradhama before production launch.</small></div><div className="why-stats"><article><strong>30+</strong><span>Years Providing high quality eyecare services</span></article><article><strong>NABH</strong><span>First NABH Accredited Eye Hospital in India</span></article><article><strong>1st</strong><span>National &amp; Global Installations of several cutting edge technologies through the years</span></article><article><strong>60+</strong><span>National and International Awards</span></article></div></section>

        <section className="doctors-section" id="doctors"><div className="section-heading"><div><Eyebrow>Meet the specialists</Eyebrow><h2>Find Expertise For Your Specific Eye Concern.</h2><p>Get personalized eye care plans from our experienced ophthalmologists with ongoing support from our specialist team to protect and restore your vision.</p></div><ArrowButton href="#doctors">View All Team</ArrowButton></div><div className="doctor-grid"><article className="doctor-card doctor-one"><div><b>PROF. DR. SRI GANESH</b><span>Chairman &amp; Managing Director,<br />Phaco &amp; Refractive Consultant</span></div></article><article className="doctor-card doctor-two"><div><b>DR. SUMAN SHREE RAMASWAMY</b><span>CEO &amp; Director, HOD Anaesthesiology</span></div></article><article className="doctor-card doctor-three"><div><b>DR. SUPRIYA SRIGANESH</b><span>Executive Director, Phaco &amp; Refractive Surgeon</span><small>View Profile →</small></div></article></div></section>

        <section className="locations-section" id="locations"><div className="section-heading"><div><Eyebrow>Our hospitals</Eyebrow><h2>Find Nethradhama Near You.</h2><p>Compare operating hours, contact details and directions before you visit.</p></div><div className="location-filter"><b>All</b><span>Bengaluru</span><span>Other cities</span></div></div><div className="location-grid">{locations.map(([tag, title, address, hours, image]) => <article className="location-card" key={title}><div style={{ backgroundImage: `url(${image})` }} /><div><b className="location-tag">{tag}</b><h3>{title}</h3><p>{address}</p><small>◷ &nbsp; {hours}</small><footer><a href="tel:+918026088000">♧ &nbsp; Call</a><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Nethradhama ${title} ${address}`)}`} target="_blank" rel="noreferrer">⌖ &nbsp; Directions</a><a className="book-link" href="#appointment">▣ &nbsp; Book</a></footer></div></article>)}</div></section>

        <section className="stories-section" id="stories"><div className="section-heading"><div><Eyebrow>Testimonial</Eyebrow><h2>What Personalised Eye Care Looks Like.</h2></div><div className="slider-buttons">← &nbsp; →</div></div><div className="stories-grid"><article><b className="stars">★★★★★</b><h3>I&apos;m so glad I chose Nethradhama</h3><p>Approaching 60, I was worried about my cataract surgery. Nethradhama made the entire process seamless—from consultation to post-surgery care. The doctors explained everything clearly and I felt supported at every step. My vision is better than I imagined.</p><footer><span className="mini-face face-one" /><b>Ramesh K.<small>62 years</small></b></footer></article><article className="story-video"><span className="sr-only">Priya S., 45 years. Patient testimonial video preview.</span></article><article><b className="stars">★★★★★</b><h3>If you care about your eyes, Nethradhama is a no-brainer</h3><p>I am beyond impressed with my LASIK experience. The technology they use, the way results were explained, and the follow-up care were all outstanding. I now see clearly without glasses for the first time in 20 years.</p><footer><span className="mini-face face-two" /><b>Suresh M.<small>38 years</small></b></footer></article></div></section>

        <section className="emergency-section" id="emergency"><Image className="emergency-icon" src="/images/emergency.webp" alt="" width={193} height={169} /><div><Eyebrow>Urgent eye care</Eyebrow><h2>A Sudden Eye Problem Should Not Wait.</h2><p>For an eye injury, sudden loss of vision, severe pain or another urgent concern, call the emergency eye-care line. For routine symptoms, book a regular appointment.</p></div><div className="emergency-actions"><a href="tel:+919845195898">☎ &nbsp; +91 98451 95898</a><a href="#appointment">▣ &nbsp; Book Routine Care</a></div></section>

        <section className="insights-section" id="insights"><div className="section-heading"><div><Eyebrow>Latest insights</Eyebrow><h2>Resources To Keep You Informed.</h2><p>Expert articles on eye health, treatments and patient care from our specialists.</p></div><ArrowButton href="#insights">View all articles</ArrowButton></div><div className="insight-grid">{[['Prepare to speak with your eye specialist','Eye Care','/images/insight-consultation.webp'],['Some eye problems are minor and don’t need urgent care','Treatment','/images/insight-examination.webp'],['What are the 7 parts of the eye?','Prevention','/images/insight-eye.webp']].map(([title, tag, image]) => <article key={title}><div style={{ backgroundImage: `url(${image})` }} /><div><b>{tag}</b><h3>{title}</h3><small>▣ &nbsp; June 7, 2022 &nbsp;&nbsp; ♙ &nbsp; Dr. Sri Ganesh</small><p>From the cornea to the optic nerve, understand the latest guidance from our specialist team...</p><a href="#insights">Read article &nbsp; →</a></div></article>)}</div></section>

        <section className="app-section" id="app"><div><Eyebrow>Eye care at your fingertips</Eyebrow><h2>Appointments And<br />Reports, Easier To Access.</h2><p>Use the Nethradhama app to manage appointments, access reports and stay connected to your eye care.</p><a href="#app" className="app-button">Learn about the app &nbsp; →</a><h3>DOWNLOAD THE APP</h3><div className="store-buttons"><Image src="/images/app-store.webp" alt="Download it from App Store" width={264} height={83} /><Image src="/images/play-store.webp" alt="Download it from Play Store" width={265} height={83} /></div></div><Image className="app-illustration" src="/images/app-mockup.webp" alt="Nethradhama app preview showing appointment booking, reports and video consultation" width={735} height={640} /></section>

        <section className="faq-section" id="faq"><div><Eyebrow>Before your visit</Eyebrow><h2>Answers That Help<br />You Arrive Prepared.</h2><p>Practical information about appointments, insurance, surgery and recovery.</p><div className="insurance-card" id="insurance"><div className="insurance-row"><Image className="shield-icon" src="/images/insurance.webp" alt="" width={69} height={69} /><div className="insurance-copy"><b>Insurance &amp; cashless support</b><span>Check eligibility and required documentation before your appointment.</span><a href="#faq">View insurance information →</a></div></div></div></div><div className="faq-list" aria-label="Frequently asked questions">
            {faqs.map(([question, answer], index) => (
              <details key={question} name="patient-faq" open={index === 0}>
                <summary>
                  <span>{question}</span>
                  <i className="faq-icon" aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div></section>
      </main>
      <footer className="site-footer"><div className="footer-brand"><a className="hospital-logo" href="#top"><Image src="/images/logo-white.webp" alt="Nethradhama Super Speciality Eye Hospital" width={362} height={49} /></a><p>Specialist eye care across Karnataka, guided by the mission &apos;Vision care par excellence.&apos;</p><p><a href="mailto:care@nethradhama.org">✉ &nbsp; care@nethradhama.org</a></p><p><a href="tel:+918026088000">☎ &nbsp; 080 2608 8000</a></p></div><div><h3>Treatments</h3><a href="#treatments">Cataract</a><a href="#treatments">LASIK &amp; SMILE</a><a href="#treatments">Retina</a><a href="#treatments">Glaucoma</a><a href="#treatments">Children&apos;s eye care</a></div><div><h3>Plan your visit</h3><a href="#doctors">Find a doctor</a><a href="#locations">Find a hospital</a><a href="#appointment">Book appointment</a><a href="#insurance">Insurance &amp; cashless</a><a href="#emergency">Emergency eye care</a></div><div><h3>Nethradhama</h3><a href="#about">About</a><a href="#about">Awards</a><a href="#about">Education &amp; research</a><a href="#about">Careers</a><a href="#about">Contact</a></div><div className="footer-bottom">© 2026 Nethradhama. Homepage redesign concept. <span>◉ &nbsp; ◎ &nbsp; ◍ &nbsp; in &nbsp;&nbsp; Privacy &nbsp;&nbsp; Terms</span></div></footer>
    </div>
  );
}
