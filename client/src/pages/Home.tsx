import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BookOpen, BrainCircuit, ChevronDown, GraduationCap, Menu, MoveUpRight, ShieldCheck, Sparkles, X } from 'lucide-react';

function Crest({ small = false }: { small?: boolean }) {
  return <div className={`crest ${small ? 'crest-small' : ''}`} aria-label="Chamano EdTech Academy C crest">
    <svg viewBox="0 0 64 72" role="img" aria-hidden="true">
      <path d="M32 3 57 12v22c0 16-10 27-25 35C17 61 7 50 7 34V12L32 3Z" fill="none" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M43 22a17 17 0 1 0 0 28" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      <path d="M44 22h-7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  </div>;
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [enquiryStatus, setEnquiryStatus] = useState('');
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 }, transition: { duration: .65, ease: 'easeOut' as const } };
  const handleEnquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEnquiryStatus('Thank you. The enquiry form is ready for connection to the academy email or booking system before launch.');
  };

  return <div className="site-shell">
    <div className="announcement"><span className="announcement-dot"/> A new kind of learning experience <span className="announcement-line"/> Enquiries now open <ArrowUpRight size={12}/></div>
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Chamano EdTech Academy home"><Crest small/><span className="brand-type"><strong>Chamano</strong><small>EDTECH ACADEMY</small></span></a>
      <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
        <a href="#about" onClick={() => setMenuOpen(false)}>Founder</a>
        <a href="#programmes" onClick={() => setMenuOpen(false)}>Learning paths</a>
        <a href="#approach" onClick={() => setMenuOpen(false)}>Our approach</a>
        <a href="#experience" onClick={() => setMenuOpen(false)}>The experience</a>
        <a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
        <a className="nav-mobile-cta" href="#contact" onClick={() => setMenuOpen(false)}>Start learning <ArrowUpRight size={15}/></a>
      </nav>
      <a className="nav-cta" href="#contact">Start learning <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grain"/>
        <div className="hero-copy">
          <motion.div {...(reduceMotion ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: .15, duration: .7 } })} className="eyebrow"><span/> EDUCATION, WITH INTENTION</motion.div>
          <motion.h1 {...(reduceMotion ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { delay: .25, duration: .8 } })}>A higher standard<br/>of <em>learning.</em></motion.h1>
          <motion.p {...(reduceMotion ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: .5, duration: .8 } })}>Personal academic tutoring, language learning and practical technology skills — taught with care, clarity and purpose.</motion.p>
          <motion.div className="hero-actions" {...(reduceMotion ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay: .65, duration: .7 } })}>
            <a className="button button-gold" href="#programmes">Explore programmes <ArrowRight size={16}/></a>
            <a className="text-link light-link" href="#approach">Discover our approach <MoveUpRight size={15}/></a>
          </motion.div>
          <div className="hero-footnote"><span className="foot-rule"/> PERSONAL GUIDANCE. PRACTICAL PROGRESS.</div>
        </div>
        <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: .96, x: 18 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1.1, delay: .25 }}>
          <div className="art-frame"><div className="art-topline"><span>FOUNDED ON CURIOSITY</span><span>01 — 04</span></div><div className="art-center"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-crest"><Crest/></div><span className="art-coordinate">C / 001</span></div><div className="art-bottom"><span>KNOWLEDGE IS A BEGINNING.</span><span>JOHANNESBURG · SOUTH AFRICA</span></div></div>
          <div className="art-caption"><span>THE CHAMANO APPROACH</span><span>LEARN / BUILD / BECOME</span></div>
        </motion.div>
        <div className="hero-index">01 <span/> 04</div>
      </section>

      <section className="about section-pad" id="about">
        <motion.div className="about-heading" {...reveal}><div className="section-kicker">01 / THE FOUNDER</div><h2>A passion for knowledge.<br/><em>A commitment to teaching.</em></h2></motion.div>
        <div className="about-grid founder-grid"><div className="founder-photo-wrap"><img className="founder-photo" src="/images/chamano-founder.webp" alt="Chamano Ramashia, founder of Chamano EdTech Academy"/><span className="founder-photo-caption">THE PERSON BEHIND THE ACADEMY</span></div><div className="about-copy"><p className="founder-name">Chamano Ramashia</p><span className="founder-role">FOUNDER · EDUCATOR · SOFTWARE DEVELOPER</span><p className="lead">My journey brings together technology, academic study, independent learning and teaching.</p><p>I am a software developer and a final-year History and Information Science student. Alongside my work in technology, I have spent time tutoring learners in Mathematics, Physical Sciences and CAT. Those experiences have shaped a simple belief: when knowledge is explained with patience and purpose, people begin to see what they are capable of.</p><p>Chamano EdTech Academy grew from that belief. I want to create a learning space where academic subjects, languages and practical technology skills can meet — and where every learner is treated as a person, not a number.</p><div className="about-values"><span><ShieldCheck size={16}/> Personal guidance</span><span><Sparkles size={16}/> Curiosity and growth</span><span><GraduationCap size={16}/> Learning with purpose</span></div></div></div>
      </section>

      <section className="intro section-pad" id="approach">
        <motion.div className="section-kicker" {...reveal}>02 / OUR PHILOSOPHY</motion.div>
        <motion.div className="intro-grid" {...reveal}>
          <h2>Education should do<br/>more than <em>inform.</em></h2>
          <div className="intro-text"><p className="lead">It should give you the confidence to think clearly, solve problems and create what comes next.</p><p>At Chamano EdTech Academy, learning brings together academic foundations, languages and practical technology. Lessons are shaped around the learner, with clear explanations, purposeful practice and room to ask questions.</p><a href="#about" className="text-link">The thinking behind Chamano <ArrowUpRight size={15}/></a></div>
        </motion.div>
        <div className="principles"><div><span>01</span><strong>Clarity over complexity</strong><p>Make difficult ideas understandable.</p></div><div><span>02</span><strong>Practice with purpose</strong><p>Turn knowledge into capability.</p></div><div><span>03</span><strong>Progress that lasts</strong><p>Build confidence beyond the lesson.</p></div></div>
      </section>

      <section className="programmes section-pad" id="programmes">
        <motion.div className="section-heading" {...reveal}><div><div className="section-kicker">03 / AREAS OF LEARNING</div><h2>Choose your <em>next step.</em></h2></div><p>Three clear pathways. A range of ways to build knowledge, confidence and practical capability.</p></motion.div>
        <div className="pathway-grid">
          <motion.article className="pathway-card" {...reveal}>
            <div className="pathway-top"><span className="pathway-number">01</span><span className="pathway-symbol">∑</span></div>
            <span className="course-level">SCHOOL SUPPORT</span><h3>Academic learning</h3>
            <p>Build strong foundations, deepen understanding and prepare with confidence.</p>
            <div className="pathway-tags"><span>Mathematics</span><span>Physical Sciences</span><span>CAT</span><span>Economics</span></div>
            <a href="#contact" className="pathway-link">Explore academic support <ArrowUpRight size={16}/></a>
          </motion.article>
          <motion.article className="pathway-card pathway-card-featured" {...reveal}>
            <div className="pathway-top"><span className="pathway-number">02</span><span className="pathway-symbol">⌘</span></div>
            <span className="course-level">PRACTICAL DIGITAL SKILLS</span><h3>Technology &amp; data</h3>
            <p>Learn by doing — from your first line of code to useful dashboards and complete projects.</p>
            <div className="pathway-tags"><span>Web development</span><span>Excel</span><span>Power BI</span><span>SQL</span><span>Guided projects</span></div>
            <a href="#contact" className="pathway-link">Explore technology learning <ArrowUpRight size={16}/></a>
          </motion.article>
          <motion.article className="pathway-card" {...reveal}>
            <div className="pathway-top"><span className="pathway-number">03</span><span className="pathway-symbol">א</span></div>
            <span className="course-level">LANGUAGE &amp; LINGUISTICS</span><h3>Hebrew studies</h3>
            <p>Begin with the foundations of Hebrew and develop your reading, vocabulary and grammar.</p>
            <div className="pathway-tags"><span>Biblical Hebrew</span><span>Reading</span><span>Vocabulary</span><span>Grammar</span></div>
            <a href="#contact" className="pathway-link">Explore Hebrew learning <ArrowUpRight size={16}/></a>
          </motion.article>
        </div>
        <div className="programme-note"><span className="note-star">✳</span> Learning is practical, personal and shaped around your goals.</div>
      </section>

      <section className="skills-marquee" aria-label="Subjects and tools taught at Chamano EdTech Academy">
        <div className="skills-track">
          {[0,1].map(copy => <div className="skills-group" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
            {['MATHEMATICS','PHYSICAL SCIENCES','ECONOMICS','CAT','HEBREW','HTML / CSS','JAVASCRIPT','REACT','EXCEL','POWER BI','SQL','PROJECT BUILDING'].map((item) => <span className="skills-item" key={`${copy}-${item}`}>{item}<i>✦</i></span>)}
          </div>)}
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="experience-visual"><div className="visual-paper"><span className="paper-label">A NOTE ON THE LEARNING EXPERIENCE</span><div className="paper-mark">C.</div><p>Thoughtful by design.<br/><em>Personal by nature.</em></p><span className="paper-foot">CHAMANO EDTECH / FIELD NOTES 001</span></div><div className="visual-stamp">C<br/><small>EDTECH ACADEMY</small></div></div>
        <div className="experience-copy"><motion.div {...reveal}><div className="section-kicker">03 / THE EXPERIENCE</div><h2>More than a lesson.<br/><em>A learning journey.</em></h2><p className="lead">A clear path from the first question to the moment it finally makes sense.</p></motion.div>
          <div className="experience-list"><div><span>01</span><div><strong>Learn with direction</strong><p>Structured lessons shaped around your goals and current level.</p></div><BookOpen size={19}/></div><div><span>02</span><div><strong>Practise with support</strong><p>Resources, exercises and guidance when you need it.</p></div><BrainCircuit size={19}/></div><div><span>03</span><div><strong>See your progress</strong><p>Keep track of lessons, milestones and what to focus on next.</p></div><MoveUpRight size={19}/></div></div>
        </div>
      </section>

      <section className="quote-band"><div className="quote-mark">“</div><blockquote>Knowledge opens doors.<br/><em>Applied knowledge builds the future.</em></blockquote><span>THE CHAMANO PHILOSOPHY</span></section>



      <section className="testimonials section-pad" id="testimonials">
        <motion.div className="section-heading" {...reveal}><div><div className="section-kicker">05 / THE LEARNING COMMUNITY</div><h2>Learning is personal.<br/><em>So are the stories.</em></h2></div><p>Honest reflections from learners, parents and people who have experienced the work.</p></motion.div>
        <div className="testimonial-grid">
          <article className="testimonial-card"><span className="testimonial-type">LEARNER EXPERIENCE</span><div className="testimonial-quote">“</div><h3>Your learning story belongs here.</h3><p>We will feature genuine feedback from learners who have given permission to share their experience.</p><span className="testimonial-credit">LEARNER · SHARED WITH PERMISSION</span></article>
          <article className="testimonial-card"><span className="testimonial-type">PARENT PERSPECTIVE</span><div className="testimonial-quote">“</div><h3>A parent's perspective matters.</h3><p>Feedback from parents and guardians will help families understand what learning with Chamano is like.</p><span className="testimonial-credit">PARENT / GUARDIAN · SHARED WITH PERMISSION</span></article>
          <article className="testimonial-card"><span className="testimonial-type">COLLABORATOR REFLECTION</span><div className="testimonial-quote">“</div><h3>Trust is built through experience.</h3><p>We will also share reflections from people who have worked with the founder on learning and technology.</p><span className="testimonial-credit">COLLABORATOR · SHARED WITH PERMISSION</span></article>
        </div>
      </section>

      <section className="faq section-pad"><div className="faq-title"><div className="section-kicker">A FEW GOOD QUESTIONS</div><h2>Before you <em>begin.</em></h2></div><div className="faq-list">{[
        ['Who is Chamano EdTech Academy for?','We support high-school learners, people beginning their technology journey and learners interested in language study.'],
        ['Are lessons online?','We are launching online first, with the possibility of in-person learning as the academy grows.'],
        ['What can I learn?','Our initial learning areas include Mathematics, Physical Sciences, CAT, Economics, Hebrew, web development, Excel and Power BI. Availability and level are confirmed when you enquire.'],
        ['How do I get started?','Send an enquiry through the contact section. We will discuss your goals and help identify the right subject, course or learning pathway.'],
      ].map(([q,a],i) => <div className="faq-item" key={q}><button onClick={() => setActiveFaq(activeFaq === i ? null : i)} aria-expanded={activeFaq === i}><span>{q}</span><ChevronDown className={activeFaq === i ? 'chevron open' : 'chevron'} size={18}/></button><AnimatePresence initial={false}>{activeFaq === i && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{a}</p></motion.div>}</AnimatePresence></div>)}</div></section>

      <section className="contact contact-form-section" id="contact">
        <div className="contact-form-inner">
          <div className="contact-intro">
            <div className="section-kicker">LET'S WORK TOGETHER</div>
            <h2>Ready to take<br/>the next <em>step?</em></h2>
            <p>Tell us what you want to learn, where you need support or what you'd like to build. We'll help you find the right place to begin.</p>
            <div className="contact-promise"><span/> PERSONAL GUIDANCE. A CLEAR WAY FORWARD.</div>
          </div>
          <form className="enquiry-form" onSubmit={handleEnquirySubmit}>
            <div className="form-row">
              <label>NAME<input name="name" type="text" placeholder="Your name" autoComplete="name" required/></label>
              <label>EMAIL<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required/></label>
            </div>
            <label>WHAT WOULD YOU LIKE HELP WITH?
              <select name="interest" defaultValue="" required>
                <option value="" disabled>Select a learning pathway</option>
                <option>Academic learning</option><option>Technology &amp; data</option><option>Hebrew studies</option><option>Not sure yet — help me choose</option>
              </select>
            </label>
            <label>TELL US A LITTLE ABOUT IT<textarea name="message" rows={4} placeholder="What are you hoping to learn or achieve?" required/></label>
            <button className="button button-gold enquiry-submit" type="submit">Prepare my enquiry <ArrowUpRight size={16}/></button>
            {enquiryStatus && <p className="form-status" role="status">{enquiryStatus}</p>}
            <span className="form-footnote">Your details will only be used to respond to your enquiry.</span>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer"><a className="brand footer-brand" href="#home"><Crest small/><span className="brand-type"><strong>Chamano</strong><small>EDTECH ACADEMY</small></span></a><span className="footer-motto">Academic learning · Languages · Technology</span><span className="footer-copy">© 2026 Chamano EdTech Academy. Learning with purpose.</span></footer>
  </div>;
}

export default Home;
