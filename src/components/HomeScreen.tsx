'use client';
import type { AgeMode, Screen } from '@/types/quiz';
import { D, U, container, pill, type Layout } from '@/lib/ui';
import Koo from './Koo';
import AgeChips from './AgeChips';
import TopicGrid from './TopicGrid';
import FaqGrid from './FaqGrid';

interface Props {
  L: Layout; ageMode: AgeMode; counts: Record<string, number>; total: number;
  onAge: (m: AgeMode) => void; onTopic: (id: string) => void; onGo: (s: Screen) => void;
}

const STEPS = [
  { c: '#2D6CDF', t: 'Choose your age', b: 'Explorer for ages 7–8: bigger text, friendly pace. Champion for 9–11: confident challenge mode.' },
  { c: '#FF8A2C', t: 'Pick a topic', b: '10 topics from Animal Kingdom to Mythology. Each 10-question test is drawn from a larger question bank. ₹15 per test.' },
  { c: '#5DCC4E', t: 'Play & celebrate', b: 'Answer 10 questions, see your score instantly, and celebrate with Koo. No waiting, no signup.' },
];

const WHO_ITS_FOR = [
  { img: '/images/persona-kid.jpg', alt: 'A boy celebrating with his phone after a quiz', num: '01', tag: 'FOR KIDS', tagColor: '#FF8A2C', title: 'Fun first', body: 'Ten-question tests, instant feedback, and a score to celebrate every single time.', reverse: false },
  { img: '/images/persona-parent.jpg', alt: 'A mother and daughter looking at a tablet together', num: '02', tag: 'FOR PARENTS', tagColor: '#65BDFF', title: 'Peace of mind', body: 'No subscription, no ads, no login needed. Pay only for the tests you actually use.', reverse: true },
  { img: '/images/persona-teacher.jpg', alt: 'A teacher giving a thumbs-up by a classroom whiteboard', num: '03', tag: 'FOR TEACHERS', tagColor: '#5DCC4E', title: 'Curriculum-aligned', body: 'Ten subjects reviewed by educators, mapped to what kids are already learning in school.', reverse: false },
];

const PRICES = [
  { label: 'Single test', price: '₹15', desc: 'One topic · 10 questions', cta: 'Get a test' },
  { label: '5-test pack', price: '₹59', desc: 'Save 21% · any 5 topics', cta: 'Get 5 tests', hot: true },
  { label: '15-test pack', price: '₹149', desc: 'Best value · save 34%', cta: 'Get 15 tests' },
];

const h1s = (sz: number, c: string) => ({ fontFamily: D, fontWeight: 900, fontSize: sz, color: c, display: 'inline-block' } as const);

export default function HomeScreen({ L, ageMode, counts, total, onAge, onTopic, onGo }: Props) {
  const h1 = L.desktop ? 68 : L.sm ? 38 : 48;
  const ctaP = L.desktop ? '16px 32px' : '13px 24px'; const ctaSz = L.desktop ? 17 : 16;
  const secTitle = { fontFamily: D, fontWeight: 900, fontSize: L.secTitle } as const;
  const eyebrow = (color: string, text: string) => (
    <div style={{ fontFamily: D, fontWeight: 800, fontSize: 13, letterSpacing: '0.08em', color, marginBottom: 10 }}>{text}</div>
  );

  return (
    <div style={{ animation: 'fadeUp 0.4s ease' }}>
      {/* HERO */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: `${L.desktop ? 72 : 40}px ${L.pad}px ${L.desktop ? 96 : 48}px` }}>
        <div aria-hidden style={{ position: 'absolute', top: -180, right: -160, width: 520, height: 520, borderRadius: 999, background: '#2D6CDF', opacity: 0.08 }} />
        <div aria-hidden style={{ position: 'absolute', bottom: -120, left: -100, width: 380, height: 380, borderRadius: 999, background: '#FF8A2C', opacity: 0.1 }} />
        {L.desktop && <div aria-hidden style={{ position: 'absolute', top: 60, left: '46%', width: 26, height: 26, borderRadius: 8, background: '#FFCD2E', transform: 'rotate(18deg)' }} />}
        {L.desktop && <div aria-hidden style={{ position: 'absolute', top: 220, left: '40%', width: 16, height: 16, borderRadius: 999, background: '#5DCC4E' }} />}

        <div style={{ ...container(L.pad), position: 'relative', display: 'flex', flexDirection: L.desktop ? 'row' : 'column', alignItems: L.desktop ? 'center' : 'stretch', gap: L.desktop ? 40 : 32 }}>
          <div style={{ flex: '1 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: 8, background: '#15235E', color: '#fff', borderRadius: 999, padding: '8px 18px', fontFamily: D, fontWeight: 800, fontSize: 12, letterSpacing: '0.05em', transform: 'rotate(-2deg)' }}>★ AGES 7–11 · INDIA&apos;S FAVOURITE QUIZ APP</div>
            <h1 style={{ margin: 0, lineHeight: 1.03, letterSpacing: '-0.01em' }}>
              <span style={h1s(h1, '#2D6CDF')}>Play</span> <span style={h1s(h1, '#E0407D')}>Smart.</span><br />
              <span style={h1s(h1, '#FF8A2C')}>Learn</span> <span style={h1s(h1, '#5DCC4E')}>Fast.</span>
            </h1>
            <p style={{ margin: 0, fontFamily: U, fontWeight: 600, fontSize: L.desktop ? 18 : 15, color: '#5b6784', lineHeight: 1.6, maxWidth: 460 }}>
              10-question tests on topics kids love — ₹15 a test, no subscription, no login. Explorer mode for ages 7–8, Champion mode for 9–11.
            </p>
            <AgeChips value={ageMode} onChange={onAge} variant="hero" />
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button className="hov-btn" onClick={() => onGo('play')} style={pill({ padding: ctaP, fontSize: ctaSz })}>Try free quiz →</button>
              <button className="hov-btn" onClick={() => onGo('packs')} style={pill({ padding: ctaP, fontSize: ctaSz, background: '#fff', color: '#2D6CDF', border: '2px solid #2D6CDF' })}>See pricing</button>
            </div>
          </div>

          <div style={{ flex: '1 1 380px', minWidth: L.desktop ? 300 : 0, position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: L.desktop ? 420 : 320 }}>
            <Koo state="cheering" size={L.desktop ? 280 : 220} style={{ boxShadow: '0 30px 70px rgba(21,35,94,0.32)' }} />
            <div style={{ position: 'absolute', top: L.desktop ? 10 : 0, left: '2%', background: '#fff', borderRadius: 16, padding: '12px 18px', boxShadow: '0 10px 28px rgba(0,0,0,0.1)', transform: 'rotate(-7deg)' }}>
              <div style={{ fontFamily: D, fontWeight: 900, fontSize: 24, color: '#2D6CDF', lineHeight: 1 }}>10</div>
              <div style={{ fontFamily: D, fontWeight: 700, fontSize: 11, color: '#5b6784' }}>topics</div>
            </div>
            <div style={{ position: 'absolute', bottom: L.desktop ? 28 : 10, right: 0, background: '#FFCD2E', borderRadius: 16, padding: '12px 18px', boxShadow: '0 10px 28px rgba(0,0,0,0.12)', transform: 'rotate(6deg)' }}>
              <div style={{ fontFamily: D, fontWeight: 900, fontSize: 24, color: '#15235E', lineHeight: 1 }}>170+</div>
              <div style={{ fontFamily: D, fontWeight: 700, fontSize: 11, color: '#15235E' }}>questions</div>
            </div>
            {L.desktop && (
              <div style={{ position: 'absolute', top: '46%', right: -4, background: '#5DCC4E', borderRadius: 999, padding: '10px 20px', boxShadow: '0 10px 24px rgba(0,0,0,0.12)', transform: 'rotate(-3deg)' }}>
                <span style={{ fontFamily: D, fontWeight: 900, fontSize: 16, color: '#fff' }}>₹15 / test</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR — editorial alternating rows */}
      <section id="who-its-for" style={{ background: '#15235E', padding: `${L.secPad}px ${L.pad}px`, position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 85% 20%, rgba(255,255,255,0.06), transparent 40%)' }} />
        <div style={{ ...container(L.pad), position: 'relative' }}>
          <div style={{ marginBottom: L.secGap }}>
            {eyebrow('#5DCC4E', "WHO IT'S FOR")}
            <h2 style={{ margin: 0, fontFamily: D, fontWeight: 900, fontSize: L.secTitle, color: '#fff', maxWidth: 560 }}>Everyone gets something to love</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {WHO_ITS_FOR.map((w, i) => (
              <div key={w.num} style={{
                display: 'flex', flexWrap: L.desktop ? (w.reverse ? 'wrap-reverse' : 'wrap') : 'wrap', alignItems: 'center', gap: L.desktop ? 40 : 20,
                padding: '32px 0', borderTop: '1.5px solid rgba(255,255,255,0.14)', borderBottom: i === WHO_ITS_FOR.length - 1 ? '1.5px solid rgba(255,255,255,0.14)' : undefined,
              }}>
                <div style={{ flex: '0 0 140px', marginLeft: L.desktop && w.reverse ? 'auto' : undefined }}>
                  <img src={w.img} alt={w.alt} style={{ width: 140, maxWidth: '45vw', height: 'auto', display: 'block', filter: 'drop-shadow(0 16px 24px rgba(0,0,0,0.25))' }} />
                </div>
                <div style={{ flex: '1 1 300px', minWidth: 0 }}>
                  <div style={{ fontFamily: D, fontWeight: 900, fontSize: 13, color: w.tagColor, marginBottom: 6 }}>{w.num} · {w.tag}</div>
                  <div style={{ fontFamily: D, fontWeight: 800, fontSize: 24, color: '#fff', marginBottom: 6 }}>{w.title}</div>
                  <div style={{ fontFamily: U, fontWeight: 600, fontSize: 15, color: 'rgba(255,255,255,0.75)', maxWidth: 480, lineHeight: 1.6 }}>{w.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — dashed path */}
      <section id="how-it-works" style={{ padding: `${L.secPad}px ${L.pad}px` }}>
        <div style={container(L.pad)}>
          <div style={{ textAlign: 'center', marginBottom: L.secGap }}>
            {eyebrow('#2D6CDF', 'HOW IT WORKS')}
            <h2 style={{ ...secTitle, margin: 0 }}>Three steps to a celebration</h2>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', position: 'relative' }}>
            {L.desktop && <div aria-hidden style={{ position: 'absolute', top: 30, left: '16%', right: '16%', height: 0, borderTop: '3px dashed #D6D0C4', zIndex: 0 }} />}
            {STEPS.map((s, i) => (
              <div key={s.t} style={{ flex: '1 1 260px', minWidth: 220, textAlign: 'center', position: 'relative', zIndex: 1, padding: '0 16px', marginBottom: L.desktop ? 0 : 28 }}>
                <div style={{ width: 60, height: 60, borderRadius: 999, background: s.c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontFamily: D, fontWeight: 900, fontSize: 24, boxShadow: `0 10px 24px ${s.c}59` }}>{i + 1}</div>
                <div style={{ fontFamily: D, fontWeight: 800, fontSize: 18, marginBottom: 8 }}>{s.t}</div>
                <div style={{ fontFamily: U, fontWeight: 600, fontSize: 14, color: '#5b6784', lineHeight: 1.6 }}>{s.b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOPICS — real functional grid, restyled header */}
      <section id="topics" style={{ padding: `${L.secPad}px 0` }}>
        <div style={container(L.pad)}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: L.secGap, flexWrap: 'wrap', gap: 12 }}>
            <div>
              {eyebrow('#9B5BDF', 'TOPICS')}
              <h2 style={{ margin: 0, fontFamily: D, fontWeight: 900, fontSize: L.desktop ? 32 : 26 }}>Something for every curiosity</h2>
              <div style={{ fontFamily: U, fontWeight: 600, fontSize: 14, color: '#5b6784', marginTop: 4 }}>{total} questions ready · 10 topics</div>
            </div>
            <button className="hov-btn" onClick={() => onGo('play')} style={pill({ padding: '10px 22px', fontSize: 15 })}>Choose a topic →</button>
          </div>
          <TopicGrid L={L} counts={counts} selected={null} onPick={onTopic} />
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: `${L.secPad}px ${L.pad}px` }}>
        <div style={container(L.pad)}>
          <div style={{ textAlign: 'center', marginBottom: L.secGap }}>
            {eyebrow('#E0407D', 'QUESTIONS PARENTS ASK')}
            <h2 style={{ ...secTitle, margin: 0 }}>Honest answers before you spend a rupee</h2>
          </div>
          <FaqGrid />
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <a href="/for-parents/" className="hov-btn" style={pill({ display: 'inline-block', padding: '12px 28px', fontSize: 16, background: '#fff', color: '#2D6CDF', border: '2px solid #2D6CDF' })}>More information for parents →</a>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ background: '#fff', borderTop: '3px solid #15235E', borderBottom: '3px solid #15235E', padding: `${L.secPad}px ${L.pad}px` }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: L.secGap }}>
            {eyebrow('#FF8A2C', 'PRICING')}
            <h2 style={{ ...secTitle, margin: 0 }}>Pay per test. Nothing else.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: L.desktop ? 'repeat(3,1fr)' : '1fr', gap: 24 }}>
            {PRICES.map(p => (
              <div key={p.label} style={{
                background: p.hot ? '#15235E' : '#FBF7EC', border: p.hot ? '2px solid #2D6CDF' : '1.5px solid #E7E2D4', borderRadius: 24, padding: '32px 24px', textAlign: 'center', position: 'relative',
                transform: L.desktop && p.hot ? 'translateY(-10px)' : undefined,
              }}>
                {p.hot && <div style={{ position: 'absolute', top: 16, right: 16, background: '#FFCD2E', color: '#15235E', borderRadius: 999, padding: '4px 12px', fontFamily: D, fontWeight: 800, fontSize: 10, transform: 'rotate(8deg)' }}>Popular</div>}
                <div style={{ fontFamily: D, fontWeight: 800, fontSize: 11, color: p.hot ? 'rgba(255,255,255,0.75)' : '#9aa3b8', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 14 }}>{p.label}</div>
                <div style={{ fontFamily: D, fontWeight: 900, fontSize: 48, color: p.hot ? '#fff' : '#15235E', lineHeight: 1 }}>{p.price}</div>
                <div style={{ fontFamily: U, fontWeight: 600, fontSize: 13, color: p.hot ? 'rgba(255,255,255,0.9)' : '#5b6784', margin: '12px 0 20px' }}>{p.desc}</div>
                <button className="hov-btn" onClick={() => onGo('packs')} style={pill({ padding: '12px 20px', fontSize: 14, width: '100%', ...(p.hot ? { background: '#FFCD2E', color: '#15235E' } : {}) })}>{p.cta}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section style={{ background: '#15235E', padding: `${L.desktop ? 72 : 48}px ${L.pad}px`, textAlign: 'center' }}>
        <div style={{ maxWidth: 620, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <Koo state="idle" size={84} />
          <h2 style={{ margin: 0, fontFamily: D, fontWeight: 900, fontSize: L.desktop ? 30 : 24, color: '#fff' }}>Ready for your first test?</h2>
          <p style={{ margin: 0, fontFamily: U, fontWeight: 600, fontSize: 15, color: 'rgba(255,255,255,0.75)' }}>Three free sample questions, no payment, no login.</p>
          <button className="hov-btn" onClick={() => onGo('play')} style={pill({ padding: '16px 36px', fontSize: 17 })}>Try free quiz →</button>
        </div>
      </section>
    </div>
  );
}
