import Image from "next/image";
import {
  HomeInteractions, InfoButton, ContactButton, BookingLink, CountUp,
  AppointmentForm, AboutTabs, TreatmentDirectoryButton, DoctorCards,
  TeamButton, HospitalLocations, Testimonials, AppDetailsButton,
  InsuranceButton, ArticleButton, PolicyButton, MobileMenu, MainNavigation,
} from "@/components/home-interactions";

const treatments = [
  ["01", "Cataract care", "Evaluation, lens counselling and advanced cataract surgery options.", "cataract"],
  ["02", "LASIK & SMILE", "Personalised assessment for laser vision-correction procedures.", "lasik"],
  ["03", "Retina", "Diagnosis and specialist management for retinal conditions.", "retina"],
  ["04", "Glaucoma", "Screening, monitoring and treatment designed to protect sight.", "retina"],
  ["05", "Cornea", "Specialist care for corneal disease, injury and transplantation.", "cornea"],
  ["06", "Children's eye care", "Gentle diagnosis and treatment for paediatric and squint conditions.", "paediatric"],
];

const locations = [
  ["Centre of excellence", "Jayanagar", "256/14, Kanakapura Main Road, 7th Block, Jayanagar, Bangalore, Karnataka - 560070.", "Mon-Sat, 8:00 AM-9:00 PM", "/Hospital%20photo.png"],
  ["Bengaluru", "Rajajinagar", "30, 19th Main Road, 2nd Block Rajajinagar, Bangalore, Karnataka - 560010.", "Mon-Sat, 9:00 AM-8:00 PM", "/Hospital%20photo%20%281%29.png"],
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
    <HomeInteractions><div className="site-shell">
      <div className="top-strip"><span>Vision care par excellence · Serving patients since 1994</span><span>Enquiry: 080 2608 8000</span><a href="tel:+919845195898">☎ &nbsp; Eye emergency: +91 98451 95898</a></div>
      <header className="main-header">
        <a className="hospital-logo" href="#top"><Image src="/images/logo.webp" alt="Nethradhama Super Speciality Eye Hospital" width={302} height={44} priority /></a>
        <MainNavigation />
        <a className="header-appointment" href="#appointment">▣ &nbsp; Book an appointment</a>
        <MobileMenu />
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy"><Eyebrow>Specialist-led eye care in Karnataka</Eyebrow><h1>Advanced <em>Eye Care,</em><br />Built Around Your Life.</h1><p>From routine eye exams to cataract, retina, glaucoma and vision correction, find the right specialist and hospital without the uncertainty.</p><ArrowButton light href="#locations">Find a nearby hospital</ArrowButton></div>
          <div className="hero-visual" role="img" aria-label="Eye specialist explaining an examination to a patient and her family" />
        </section>
        <div className="quick-actions"><a href="#treatments"><Image src="/images/quick-treatment.webp" alt="" width={55} height={55} /><div><b>Explore a treatment</b><small>Understand your care options</small></div><i>→</i></a><a href="#doctors"><Image src="/images/quick-doctor.webp" alt="" width={55} height={55} /><div><b>Find a specialist</b><small>Search by concern and location</small></div><i>→</i></a><a href="#emergency"><Image src="/images/quick-urgent.webp" alt="" width={55} height={55} /><div><b>I need urgent eye care</b><small>Call the emergency team</small></div><i>→</i></a></div>

        <section className="appointment-section" id="appointment"><div className="appointment-copy"><Eyebrow>Appointments</Eyebrow><h2>Book The Right Care in<br />A Few Simple Steps.</h2><p>Tell us what you need first. You can choose a doctor—or let us match you with the right specialist.</p><div className="prototype-note">ⓘ <span>Choose your preferences to prepare an enquiry. The care team will confirm availability and your appointment.</span></div></div><AppointmentForm /></section>

        <section className="about-section" id="about"><AboutTabs><div className="about-grid"><div><Eyebrow>Who we are?</Eyebrow><h2>The Great Place for<br />Exceptional Eye Care</h2><p>For over 31+ years, Nethradhama Eye Hospital has combined clinical excellence, advanced technology, and compassionate care to protect the gift of sight. Our specialists provide trusted, patient-first eye care at every stage of life.</p><InfoButton className="arrow-button" title="About Nethradhama" content={<><p>Nethradhama provides specialist eye care across Karnataka. The care team helps patients find a specialist and hospital for their needs.</p><p>Explore treatments, meet the specialists, or contact the care team to plan a visit.</p><BookingLink className="outline-button">Plan your visit →</BookingLink></>}>Know More →</InfoButton><div className="about-stats"><span><b>◌</b><strong><CountUp value={5} suffix=" lakhs+" /><small>Cataract Surgeries</small></strong></span><span><b>♙</b><strong><CountUp value={1} suffix=" lakh+" /><small>Refractive Surgeries</small></strong></span></div></div><Image className="chairman-image" src="/Doctor%20visual.png" alt="Prof. Dr. Sri Ganesh, Chairman and Managing Director" width={2380} height={2376} sizes="(max-width: 900px) 100vw, 45vw" /></div></AboutTabs></section>

        <section className="treatments-section" id="treatments"><div className="section-heading"><div><Eyebrow>Specialist services</Eyebrow><h2>Care For Every Stage Of Your Vision.</h2></div><TreatmentDirectoryButton treatments={treatments} /></div><div className="treatment-grid">{treatments.map(([num, title, desc, icon], index) => <BookingLink className="treatment-card" treatment={title} key={title}><span className="card-number">{num}</span><Image className="treatment-icon" src={`/images/${icon}.webp`} alt="" width={48} height={48} /><h3>{title}</h3><p>{desc}</p><b className="small-arrow">{index === 0 ? "Explore cataract care" : index === 1 ? "Explore vision correction" : index === 5 ? "Explore paediatric care" : `Explore ${title.toLowerCase()} care`} &nbsp; →</b></BookingLink>)}</div></section>

        <section className="why-section"><div><Eyebrow>Why Nethradhama</Eyebrow><h2>Built on specialist expertise, quality systems and compassionate care.</h2><p>Nethradhama&apos;s public record highlights a history of clinical education, quality improvement and investment in advanced eye-care technology.</p><InfoButton className="arrow-button" title="Our story and quality journey" content={<><p>Nethradhama has served patients since 1994, with a focus on clinical education, quality improvement and advanced eye-care technology.</p><p>Contact the hospital for current accreditation details and its quality journey.</p><ContactButton className="outline-button">Contact the team →</ContactButton></>}>▣ &nbsp; Our story and quality journey →</InfoButton><small>*Accreditation and count claims must be revalidated by Nethradhama before production launch.</small></div><div className="why-stats"><article><Image className="stat-icon" src="/images/stat-experience.webp" alt="" width={42} height={42} /><strong><CountUp value={30} suffix="+" /></strong><span>Years Providing high quality eyecare services</span></article><article><Image className="stat-icon" src="/images/stat-award.webp" alt="" width={42} height={42} /><strong>NABH</strong><span>First NABH Accredited Eye Hospital in India</span></article><article><Image className="stat-icon" src="/images/stat-shield.webp" alt="" width={42} height={42} /><strong><CountUp value={1} suffix="st" /></strong><span>National &amp; Global Installations of several cutting edge technologies through the years</span></article><article><Image className="stat-icon" src="/images/stat-location.webp" alt="" width={42} height={42} /><strong><CountUp value={60} suffix="+" /></strong><span>National and International Awards</span></article></div></section>

        <section className="doctors-section" id="doctors"><div className="section-heading"><div><Eyebrow>Meet the specialists</Eyebrow><h2>Find Expertise For Your Specific Eye Concern.</h2><p>Get personalized eye care plans from our experienced ophthalmologists with ongoing support from our specialist team to protect and restore your vision.</p></div><TeamButton /></div><DoctorCards /></section>

        <section className="locations-section" id="locations"><HospitalLocations locations={locations} /></section>

        <section className="stories-section" id="stories"><Testimonials /></section>

        <section className="emergency-section" id="emergency"><Image className="emergency-icon" src="/images/emergency.webp" alt="" width={193} height={169} /><div><Eyebrow>Urgent eye care</Eyebrow><h2>A Sudden Eye Problem Should Not Wait.</h2><p>For an eye injury, sudden loss of vision, severe pain or another urgent concern, call the emergency eye-care line. For routine symptoms, book a regular appointment.</p></div><div className="emergency-actions"><a href="tel:+919845195898">☎ &nbsp; +91 98451 95898</a><a href="#appointment">▣ &nbsp; Book Routine Care</a></div></section>

        <section className="insights-section" id="insights"><div className="section-heading"><div><Eyebrow>Latest insights</Eyebrow><h2>Resources To Keep You Informed.</h2><p>Expert articles on eye health, treatments and patient care from our specialists.</p></div><InfoButton className="arrow-button" title="Latest insights" content={<div className="detail-directory">{["Prepare to speak with your eye specialist", "Some eye problems are minor and don’t need urgent care", "What are the 7 parts of the eye?"].map((title) => <article key={title}><h3>{title}</h3><ArticleButton title={title}>Open article preview →</ArticleButton></article>)}</div>}>View all articles →</InfoButton></div><div className="insight-grid">{[['Prepare to speak with your eye specialist','Eye Care','/Article%20image.png'],['Some eye problems are minor and don’t need urgent care','Treatment','/Article%20image%20%281%29.png'],['What are the 7 parts of the eye?','Prevention','/Article%20image%20%282%29.png']].map(([title, tag, image]) => <article key={title}><div style={{ backgroundImage: `url(${image})` }} /><div><b>{tag}</b><h3>{title}</h3><small>▣ &nbsp; June 7, 2022 &nbsp;&nbsp; ♙ &nbsp; Dr. Sri Ganesh</small><p>From the cornea to the optic nerve, understand the latest guidance from our specialist team...</p><ArticleButton title={title}>Read article &nbsp; →</ArticleButton></div></article>)}</div></section>

        <section className="app-section" id="app"><div><Eyebrow>Eye care at your fingertips</Eyebrow><h2>Appointments And<br />Reports, Easier To Access.</h2><p>Use the Nethradhama app to manage appointments, access reports and stay connected to your eye care.</p><AppDetailsButton>Learn about the app &nbsp; →</AppDetailsButton><h3>DOWNLOAD THE APP</h3><div className="store-buttons"><AppDetailsButton className="store-button" platform="App Store"><Image src="/images/app-store.webp" alt="Download it from App Store" width={264} height={83} /></AppDetailsButton><AppDetailsButton className="store-button" platform="Play Store"><Image src="/images/play-store.webp" alt="Download it from Play Store" width={265} height={83} /></AppDetailsButton></div></div><Image className="app-illustration" src="/App%20showcase.png" alt="Nethradhama app preview showing appointment booking, reports and video consultation" width={2328} height={2140} sizes="(max-width: 900px) 100vw, 45vw" /></section>

        <section className="faq-section" id="faq"><div><Eyebrow>Before your visit</Eyebrow><h2>Answers That Help<br />You Arrive Prepared.</h2><p>Practical information about appointments, insurance, surgery and recovery.</p><div className="insurance-card" id="insurance"><div className="insurance-row"><Image className="shield-icon" src="/images/insurance.webp" alt="" width={69} height={69} /><div className="insurance-copy"><b>Insurance &amp; cashless support</b><span>Check eligibility and required documentation before your appointment.</span><InsuranceButton>View insurance information →</InsuranceButton></div></div></div></div><div className="faq-list" aria-label="Frequently asked questions">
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
      <footer className="site-footer"><div className="footer-brand"><a className="hospital-logo" href="#top"><Image src="/images/logo-white.webp" alt="Nethradhama Super Speciality Eye Hospital" width={362} height={49} /></a><p>Specialist eye care across Karnataka, guided by the mission &apos;Vision care par excellence.&apos;</p><p><a href="mailto:care@nethradhama.org">✉ &nbsp; care@nethradhama.org</a></p><p><a href="tel:+918026088000">☎ &nbsp; 080 2608 8000</a></p></div><div><h3>Treatments</h3><BookingLink treatment="Cataract care">Cataract</BookingLink><BookingLink treatment="LASIK & SMILE">LASIK &amp; SMILE</BookingLink><BookingLink treatment="Retina">Retina</BookingLink><BookingLink treatment="Glaucoma">Glaucoma</BookingLink><BookingLink treatment="Children's eye care">Children&apos;s eye care</BookingLink></div><div><h3>Plan your visit</h3><a href="#doctors">Find a doctor</a><a href="#locations">Find a hospital</a><a href="#appointment">Book appointment</a><InsuranceButton>Insurance &amp; cashless</InsuranceButton><a href="#emergency">Emergency eye care</a></div><div><h3>Nethradhama</h3><a href="#about">About</a><ContactButton title="Awards">Awards</ContactButton><ContactButton title="Education &amp; research">Education &amp; research</ContactButton><ContactButton title="Careers">Careers</ContactButton><ContactButton title="Contact">Contact</ContactButton></div><div className="footer-bottom">© 2026 Nethradhama. Homepage redesign concept. <div className="footer-legal"><ContactButton title="Social channels">Social channels</ContactButton><PolicyButton policy="Privacy" /><PolicyButton policy="Terms" /></div></div></footer>
    </div></HomeInteractions>
  );
}
