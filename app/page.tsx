'use client';

import { useState } from 'react';
import { ArrowUpRight, ArrowLeft, Menu, X, Globe2, Code2, Smartphone, Blocks, ShieldCheck, Zap, Layers3, ChevronDown, Mail, MoveUpRight } from 'lucide-react';

type Lang = 'en' | 'ar';

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const ar = lang === 'ar';
  const copy = ar ? {
    nav: ['الرئيسية', 'خدماتنا', 'من نحن', 'تواصل معنا'],
    eyebrow: 'شريكك في التحول الرقمي',
    titleA: 'نحوّل أفكارك', titleB: 'إلى حلول رقمية', titleC: 'تصنع الفرق.',
    desc: 'نصمم ونطوّر تجارب رقمية ذكية تساعد الشركات على النمو، وتمنح أفكارها مساحة لتصبح واقعاً.',
    primary: 'ابدأ مشروعك', secondary: 'اكتشف خدماتنا',
    trusted: 'حلول تقنية مصممة لأعمال المستقبل',
    servicesEyebrow: 'ماذا نقدم', servicesTitle: 'تقنية تخدم رؤيتك،', servicesTitle2: 'وحلول تنمو معك.',
    servicesDesc: 'من الفكرة الأولى إلى الإطلاق وما بعده، نوفر الأدوات الرقمية التي تحتاجها لتتقدم بثقة.',
    services: [
      { n: '01', title: 'تصميم وتطوير المواقع', desc: 'مواقع سريعة وعصرية ومتوافقة مع جميع الأجهزة، مصممة لتحويل الزوار إلى عملاء.', tags: ['Next.js', 'واجهات UI/UX'] },
      { n: '02', title: 'تطبيقات الهواتف', desc: 'تطبيقات عملية وسلسة تمنح عملاءك تجربة استخدام مميزة على مختلف الأجهزة.', tags: ['iOS', 'Android'] },
      { n: '03', title: 'أنظمة إدارة الشركات', desc: 'أنظمة مخصصة لتنظيم العمليات وإدارة البيانات ومتابعة أداء أعمالك من مكان واحد.', tags: ['لوحات تحكم', 'أتمتة'] },
    ],
    approachEyebrow: 'لماذا نحن', approachTitle: 'نبني بعناية،', approachTitle2: 'ونفكر بالمستقبل.',
    features: [ ['جودة في كل تفصيل', 'نهتم بالتجربة والأداء وسهولة الاستخدام، من أول تفاعل حتى آخر خطوة.'], ['حلول قابلة للتوسع', 'نبني أساساً تقنياً مرناً ينمو مع احتياجات مشروعك.'], ['شراكة مستمرة', 'نعمل معك بوضوح وتواصل مستمر في كل مرحلة من مراحل التنفيذ.'] ],
    ctaEyebrow: 'لديك فكرة؟ لنبدأ', ctaTitle: 'مشروعك القادم يبدأ', ctaTitle2: 'بمحادثة بسيطة.', ctaDesc: 'أخبرنا بما تفكر به، ولنضع معاً الخطوة الأولى نحو حل رقمي يصنع قيمة حقيقية.', ctaButton: 'تحدث معنا',
    footer: 'حلول رقمية تصنع فرصاً جديدة.'
  } : {
    nav: ['Home', 'Services', 'About', 'Contact'],
    eyebrow: 'YOUR PARTNER IN DIGITAL TRANSFORMATION',
    titleA: 'We turn ideas', titleB: 'into digital solutions', titleC: 'that move you forward.',
    desc: 'We design and build thoughtful digital experiences that help businesses grow and turn ambitious ideas into reality.',
    primary: 'Start a project', secondary: 'Explore services',
    trusted: 'Technology built for what comes next',
    servicesEyebrow: 'WHAT WE DO', servicesTitle: 'Technology with purpose.', servicesTitle2: 'Solutions that scale.',
    servicesDesc: 'From the first idea to launch and beyond, we create the digital tools that help you move forward with confidence.',
    services: [
      { n: '01', title: 'Web Design & Development', desc: 'Fast, modern and responsive websites, thoughtfully crafted to turn visitors into customers.', tags: ['Next.js', 'UI/UX Design'] },
      { n: '02', title: 'Mobile Applications', desc: 'Intuitive mobile experiences that keep your customers connected across their devices.', tags: ['iOS', 'Android'] },
      { n: '03', title: 'Business Management Systems', desc: 'Custom platforms to streamline operations, organize data and bring your business into focus.', tags: ['Dashboards', 'Automation'] },
    ],
    approachEyebrow: 'WHY WORK WITH US', approachTitle: 'Built with care.', approachTitle2: 'Designed for tomorrow.',
    features: [ ['Quality in every detail', 'We care about the experience, performance and usability at every touchpoint.'], ['Ready to grow', 'We build flexible foundations that evolve alongside your business.'], ['A lasting partnership', 'Clear communication and thoughtful collaboration at every stage.'] ],
    ctaEyebrow: 'HAVE AN IDEA? LET’S TALK', ctaTitle: 'Your next big thing', ctaTitle2: 'starts with a conversation.', ctaDesc: 'Tell us what you have in mind. Together, we can take the first step toward something meaningful.', ctaButton: 'Get in touch',
    footer: 'Digital solutions that open new possibilities.'
  };
  const servicesIcons = [Code2, Smartphone, Blocks];
  const isRTL = ar;
  const goContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  const goServices = () => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <main dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <header className="site-header wrap">
        <a className="brand" href="#home" aria-label="Gift Card Replacement home">
          <span className="brand-mark"><span/><span/><span/><span/></span>
          <span className="brand-name">GIFT CARD <b>REPLACEMENT</b><small>DIGITAL SOLUTIONS</small></span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>{copy.nav[0]}</a><a href="#services" onClick={() => setMenuOpen(false)}>{copy.nav[1]}</a><a href="#about" onClick={() => setMenuOpen(false)}>{copy.nav[2]}</a><a href="#contact" onClick={() => setMenuOpen(false)}>{copy.nav[3]}</a>
        </nav>
        <div className="header-actions">
          <button className="lang-switch" onClick={() => setLang(ar ? 'en' : 'ar')} aria-label="Switch language"><Globe2 size={16}/><span>{ar ? 'EN' : 'عربي'}</span></button>
          <button className="header-cta" onClick={goContact}>{ar ? 'لنتحدث' : 'Let’s talk'} <ArrowUpRight size={16}/></button>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/>{copy.eyebrow}</div>
          <h1>{copy.titleA}<br/><span>{copy.titleB}</span><br/>{copy.titleC}</h1>
          <p className="hero-description">{copy.desc}</p>
          <div className="hero-actions"><button className="button-primary" onClick={goContact}>{copy.primary} {isRTL ? <ArrowLeft size={18}/> : <ArrowUpRight size={18}/>}</button><button className="button-quiet" onClick={goServices}>{copy.secondary} <span>↗</span></button></div>
          <div className="hero-footnote"><span className="footnote-line"/><span>{copy.trusted}</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract digital technology illustration">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-orbit orbit-three"/>
          <div className="art-grid"/>
          <div className="core-glow"/><div className="core-card"><div className="core-top"><span className="core-dot"/><span className="core-dot"/><span className="core-dot"/><span className="core-label">GCR / DIGITAL CORE</span></div><div className="core-symbol"><span/><span/><span/><span/></div><div className="core-bottom"><span>IDEAS INTO IMPACT</span><span>● ONLINE</span></div></div>
          <div className="float-card float-top"><span className="float-icon"><Zap size={17}/></span><span><b>Smart solutions</b><small>Built around you</small></span></div>
          <div className="float-card float-bottom"><span className="float-icon"><ShieldCheck size={17}/></span><span><b>Made to scale</b><small>Ready for tomorrow</small></span></div>
          <div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div><div className="art-star">✳</div>
        </div>
      </section>

      <section className="services-section" id="services"><div className="wrap">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot"/>{copy.servicesEyebrow}</div><h2>{copy.servicesTitle}<br/><span>{copy.servicesTitle2}</span></h2></div><p>{copy.servicesDesc}</p></div>
        <div className="service-grid">{copy.services.map((service, i) => { const Icon = servicesIcons[i]; return <article className="service-card" key={service.n}><div className="service-card-top"><span className="service-number">/{service.n}</span><span className="service-icon"><Icon size={23}/></span></div><h3>{service.title}</h3><p>{service.desc}</p><div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div><button className="card-arrow" onClick={goContact} aria-label="Ask about this service">{isRTL ? <ArrowLeft size={18}/> : <ArrowUpRight size={18}/>}</button></article>})}</div>
      </div></section>

      <section className="about-section wrap" id="about"><div className="about-visual"><div className="about-orb"><div className="orb-ring ring-a"/><div className="orb-ring ring-b"/><div className="orb-center"><Layers3 size={39}/><span>GCR</span></div><span className="orb-label label-a">DESIGN</span><span className="orb-label label-b">BUILD</span><span className="orb-label label-c">GROW</span></div><div className="visual-caption">THOUGHTFUL BY DESIGN <span>✳</span></div></div><div className="about-copy"><div className="eyebrow"><span className="eyebrow-dot"/>{copy.approachEyebrow}</div><h2>{copy.approachTitle}<br/><span>{copy.approachTitle2}</span></h2><div className="feature-list">{copy.features.map((f, i) => <div className="feature" key={f[0]}><span className="feature-index">0{i+1}</span><div><h3>{f[0]}</h3><p>{f[1]}</p></div></div>)}</div></div></section>

      <section className="contact-section wrap" id="contact"><div className="contact-panel"><div className="contact-decoration"/><div className="contact-content"><div className="eyebrow"><span className="eyebrow-dot"/>{copy.ctaEyebrow}</div><h2>{copy.ctaTitle}<br/><span>{copy.ctaTitle2}</span></h2><p>{copy.ctaDesc}</p><a className="button-primary" href="mailto:YOUR_EMAIL@example.com">{copy.ctaButton} {isRTL ? <ArrowLeft size={18}/> : <ArrowUpRight size={18}/>}</a></div><div className="contact-side"><div className="contact-mark"><Mail size={31}/></div><span>LET’S CREATE<br/>SOMETHING GREAT.</span><MoveUpRight size={24}/></div></div></section>

      <footer className="site-footer wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark"><span/><span/><span/><span/></span><span className="brand-name">GIFT CARD <b>REPLACEMENT</b><small>DIGITAL SOLUTIONS</small></span></a><p>{copy.footer}</p><span className="copyright">© {new Date().getFullYear()} GCR. ALL RIGHTS RESERVED.</span></footer>
    </main>
  );
}
