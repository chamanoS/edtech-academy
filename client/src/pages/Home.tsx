import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BookOpen, BrainCircuit, ChevronDown, GraduationCap, MoveUpRight, ShieldCheck, Sparkles } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Crest from '../components/branding/Crest';
import Contact from '../components/sections/Contact';
import SectionHeading from '../components/ui/SectionHeading';



function Home() {
    const [activeFaq, setActiveFaq] = useState<number | null>(0);
    const reduceMotion = useReducedMotion();
    const reveal = reduceMotion ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 }, transition: { duration: .65, ease: 'easeOut' as const } };


    return <div className="site-shell">
        <Navbar />

        <main>
            <section className="hero" id="home">
                <div className="hero-grain" />
                <div className="hero-copy">
                    <motion.div {...(reduceMotion ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: .15, duration: .7 } })} className="eyebrow"><span /> EDUCATION, WITH INTENTION</motion.div>
                    <motion.h1 {...(reduceMotion ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { delay: .25, duration: .8 } })}>A higher standard<br />of <em>learning.</em></motion.h1>
                    <motion.p {...(reduceMotion ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: .5, duration: .8 } })}>Personal academic tutoring, language learning and practical technology skills — taught with care, clarity and purpose.</motion.p>
                    <motion.div className="hero-actions" {...(reduceMotion ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay: .65, duration: .7 } })}>
                        <a className="button button-gold" href="#programmes">Explore programmes <ArrowRight size={16} /></a>
                        <a className="text-link light-link" href="#approach">Discover our approach <MoveUpRight size={15} /></a>
                    </motion.div>
                    <div className="hero-footnote"><span className="foot-rule" /> PERSONAL GUIDANCE. PRACTICAL PROGRESS.</div>
                </div>
                <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: .96, x: 18 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1.1, delay: .25 }}>
                    <div className="art-frame"><div className="art-topline"><span>FOUNDED ON CURIOSITY</span><span>01 — 04</span></div><div className="art-center"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-crest"><Crest /></div><span className="art-coordinate">C / 001</span></div><div className="art-bottom"><span>KNOWLEDGE IS A BEGINNING.</span><span>JOHANNESBURG · SOUTH AFRICA</span></div></div>
                    <div className="art-caption"><span>THE CHAMANO APPROACH</span><span>LEARN / BUILD / BECOME</span></div>
                </motion.div>
                <div className="hero-index">01 <span /> 04</div>
            </section>

            <section className="about section-pad" id="about">
                <motion.div className="about-heading" {...reveal}><div className="section-kicker">01 / THE FOUNDER</div><h2>A passion for knowledge.<br /><em>A commitment to teaching.</em></h2></motion.div>
                <div className="about-grid founder-grid"><div className="founder-photo-wrap"><img className="founder-photo" src="/images/chamano-founder.webp" alt="Chamano Ramashia, founder of Chamano EdTech Academy" /><span className="founder-photo-caption">THE PERSON BEHIND THE ACADEMY</span></div><div className="about-copy"><p className="founder-name">Chamano Ramashia</p><span className="founder-role">FOUNDER · EDUCATOR · SOFTWARE DEVELOPER</span><p className="lead">My journey brings together technology, academic study, independent learning and teaching.</p><p>I am a software developer and a final-year History and Information Science student. Alongside my work in technology, I have spent time tutoring learners in Mathematics, Physical Sciences and CAT. Those experiences have shaped a simple belief: when knowledge is explained with patience and purpose, people begin to see what they are capable of.</p><p>Chamano EdTech Academy grew from that belief. I want to create a learning space where academic subjects, languages and practical technology skills can meet — and where every learner is treated as a person, not a number.</p><div className="about-values"><span><ShieldCheck size={16} /> Personal guidance</span><span><Sparkles size={16} /> Curiosity and growth</span><span><GraduationCap size={16} /> Learning with purpose</span></div></div></div>
            </section>

            <section className="intro section-pad" id="approach">
                <motion.div className="section-kicker" {...reveal}>02 / OUR PHILOSOPHY</motion.div>
                <motion.div className="intro-grid" {...reveal}>
                    <h2>Education should do<br />more than <em>inform.</em></h2>
                    <div className="intro-text"><p className="lead">It should give you the confidence to think clearly, solve problems and create what comes next.</p><p>At Chamano EdTech Academy, learning brings together academic foundations, languages and practical technology. Lessons are shaped around the learner, with clear explanations, purposeful practice and room to ask questions.</p><a href="#about" className="text-link">The thinking behind Chamano <ArrowUpRight size={15} /></a></div>
                </motion.div>
                <div className="principles"><div><span>01</span><strong>Clarity over complexity</strong><p>Make difficult ideas understandable.</p></div><div><span>02</span><strong>Practice with purpose</strong><p>Turn knowledge into capability.</p></div><div><span>03</span><strong>Progress that lasts</strong><p>Build confidence beyond the lesson.</p></div></div>
            </section>

            <section className="programmes section-pad" id="programmes">

                <motion.div {...reveal}>
                    <SectionHeading
                        eyebrow="03 / AREAS OF LEARNING"
                        title={
                            <>
                                Choose your <em>next step.</em>
                            </>
                        }
                        description="Three clear pathways. A range of ways to build knowledge, confidence and practical capability."
                    />
                </motion.div>

                <div className="pathway-grid">
                    <motion.article className="pathway-card" {...reveal}>
                        <div className="pathway-top"><span className="pathway-number">01</span><span className="pathway-symbol">∑</span></div>
                        <span className="course-level">SCHOOL SUPPORT</span><h3>Academic learning</h3>
                        <p>Build strong foundations, deepen understanding and prepare with confidence.</p>
                        <div className="pathway-tags"><span>Mathematics</span><span>Physical Sciences</span><span>CAT</span><span>Economics</span></div>
                        <a href="#contact" className="pathway-link">Explore academic support <ArrowUpRight size={16} /></a>
                    </motion.article>
                    <motion.article className="pathway-card pathway-card-featured" {...reveal}>
                        <div className="pathway-top"><span className="pathway-number">02</span><span className="pathway-symbol">⌘</span></div>
                        <span className="course-level">PRACTICAL DIGITAL SKILLS</span><h3>Technology &amp; data</h3>
                        <p>Learn by doing — from your first line of code to useful dashboards and complete projects.</p>
                        <div className="pathway-tags"><span>Web development</span><span>Excel</span><span>Power BI</span><span>SQL</span><span>Guided projects</span></div>
                        <a href="#contact" className="pathway-link">Explore technology learning <ArrowUpRight size={16} /></a>
                    </motion.article>
                    <motion.article className="pathway-card" {...reveal}>
                        <div className="pathway-top"><span className="pathway-number">03</span><span className="pathway-symbol">א</span></div>
                        <span className="course-level">LANGUAGE &amp; LINGUISTICS</span><h3>Hebrew studies</h3>
                        <p>Begin with the foundations of Hebrew and develop your reading, vocabulary and grammar.</p>
                        <div className="pathway-tags"><span>Biblical Hebrew</span><span>Reading</span><span>Vocabulary</span><span>Grammar</span></div>
                        <a href="#contact" className="pathway-link">Explore Hebrew learning <ArrowUpRight size={16} /></a>
                    </motion.article>
                </div>
                <div className="programme-note"><span className="note-star">✳</span> Learning is practical, personal and shaped around your goals.</div>
            </section>

            <section className="skills-marquee" aria-label="Subjects and tools taught at Chamano EdTech Academy">
                <div className="skills-track">
                    {[0, 1].map(copy => <div className="skills-group" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                        {['MATHEMATICS', 'PHYSICAL SCIENCES', 'ECONOMICS', 'CAT', 'HEBREW', 'HTML / CSS', 'JAVASCRIPT', 'REACT', 'EXCEL', 'POWER BI', 'SQL', 'PROJECT BUILDING'].map((item) => <span className="skills-item" key={`${copy}-${item}`}>{item}<i>✦</i></span>)}
                    </div>)}
                </div>
            </section>

            <section className="experience" id="experience">
                <div className="experience-visual"><div className="visual-paper"><span className="paper-label">A NOTE ON THE LEARNING EXPERIENCE</span><div className="paper-mark">C.</div><p>Thoughtful by design.<br /><em>Personal by nature.</em></p><span className="paper-foot">CHAMANO EDTECH / FIELD NOTES 001</span></div><div className="visual-stamp">C<br /><small>EDTECH ACADEMY</small></div></div>
                <div className="experience-copy"><motion.div {...reveal}><div className="section-kicker">03 / THE EXPERIENCE</div><h2>More than a lesson.<br /><em>A learning journey.</em></h2><p className="lead">A clear path from the first question to the moment it finally makes sense.</p></motion.div>
                    <div className="experience-list"><div><span>01</span><div><strong>Learn with direction</strong><p>Structured lessons shaped around your goals and current level.</p></div><BookOpen size={19} /></div><div><span>02</span><div><strong>Practise with support</strong><p>Resources, exercises and guidance when you need it.</p></div><BrainCircuit size={19} /></div><div><span>03</span><div><strong>See your progress</strong><p>Keep track of lessons, milestones and what to focus on next.</p></div><MoveUpRight size={19} /></div></div>
                </div>
            </section>

            <section className="quote-band"><div className="quote-mark">“</div><blockquote>Knowledge opens doors.<br /><em>Applied knowledge builds the future.</em></blockquote><span>THE CHAMANO PHILOSOPHY</span></section>



            <section className="testimonials section-pad" id="testimonials">
                <motion.div  {...reveal}>
                    <SectionHeading
                        eyebrow="05 / THE LEARNING COMMUNITY"
                        title={
                            <>
                                Learning is personal.<br /><em>So are the stories.</em>
                            </>
                        }
                        description="Honest reflections from learners, parents and people who have experienced the work."
                    /></motion.div>
                <div className="testimonial-grid">
                    <article className="testimonial-card"><span className="testimonial-type">LEARNER EXPERIENCE</span><div className="testimonial-quote">“</div><h3>Your learning story belongs here.</h3><p>We will feature genuine feedback from learners who have given permission to share their experience.</p><span className="testimonial-credit">LEARNER · SHARED WITH PERMISSION</span></article>
                    <article className="testimonial-card"><span className="testimonial-type">PARENT PERSPECTIVE</span><div className="testimonial-quote">“</div><h3>A parent's perspective matters.</h3><p>Feedback from parents and guardians will help families understand what learning with Chamano is like.</p><span className="testimonial-credit">PARENT / GUARDIAN · SHARED WITH PERMISSION</span></article>
                    <article className="testimonial-card"><span className="testimonial-type">COLLABORATOR REFLECTION</span><div className="testimonial-quote">“</div><h3>Trust is built through experience.</h3><p>We will also share reflections from people who have worked with the founder on learning and technology.</p><span className="testimonial-credit">COLLABORATOR · SHARED WITH PERMISSION</span></article>
                </div>
            </section>

            <section className="faq section-pad"><div className="faq-title"><div className="section-kicker">A FEW GOOD QUESTIONS</div><h2>Before you <em>begin.</em></h2></div><div className="faq-list">{[
                ['Who is Chamano EdTech Academy for?', 'We support high-school learners, people beginning their technology journey and learners interested in language study.'],
                ['Are lessons online?', 'We are launching online first, with the possibility of in-person learning as the academy grows.'],
                ['What can I learn?', 'Our initial learning areas include Mathematics, Physical Sciences, CAT, Economics, Hebrew, web development, Excel and Power BI. Availability and level are confirmed when you enquire.'],
                ['How do I get started?', 'Send an enquiry through the contact section. We will discuss your goals and help identify the right subject, course or learning pathway.'],
            ].map(([q, a], i) => <div className="faq-item" key={q}><button onClick={() => setActiveFaq(activeFaq === i ? null : i)} aria-expanded={activeFaq === i}><span>{q}</span><ChevronDown className={activeFaq === i ? 'chevron open' : 'chevron'} size={18} /></button><AnimatePresence initial={false}>{activeFaq === i && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{a}</p></motion.div>}</AnimatePresence></div>)}</div></section>


            <Contact />

        </main>

        <Footer />

    </div>;
}

export default Home;
