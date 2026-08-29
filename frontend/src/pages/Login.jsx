import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck, ChevronDown } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Seo from '../components/Seo';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: 'Who can request admin access?',
      a: 'Any close or extended family member can request access — an existing admin simply needs to confirm your place in the tree before approving.',
    },
    {
      q: 'What can admins actually change?',
      a: 'Admins can add or edit relatives, upload photographs into albums, record life events, and write or edit family stories.',
    },
    {
      q: 'Is my information kept private?',
      a: 'Yes. The archive is not indexed publicly, and only invited family members can ever sign in to make changes.',
    },
  ];

  const trustPoints = [
    'Invite-only admin accounts',
    'Every edit is attributed to a person',
    'Photos stored privately, never sold',
    'Family-reviewed before publishing',
  ];

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email and password.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    // No live backend is available yet for authentication — this is a front-end
    // placeholder flow. We simply validate client-side and route to the admin area.
    setTimeout(() => {
      setSubmitting(false);
      navigate('/admin');
    }, 600);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f3eee5]">
      <Seo
        title="Family Admin Login | Heritage Archive"
        description="Secure sign-in for trusted family members and admins to manage the Heritage Archive family tree, photos, and stories."
        canonical="https://heritage-archive-works.preview.imagine.bo/login"
      />
      <Header />

      <main className="flex-1 relative overflow-hidden">
        {/* Asymmetric-grid page header */}
        <section className="relative py-20 md:py-28 px-6 md:px-16 border-b border-[#c2985b]/25">
          <div
            className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full opacity-15 blur-3xl pointer-events-none"
            style={{ background: '#c2985b' }}
          />
          <div
            className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full opacity-10 blur-3xl pointer-events-none"
            style={{ background: '#46321d' }}
          />
          <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="md:col-span-7 md:col-start-1"
            >
              <span className="text-xs uppercase tracking-[0.14em] font-medium text-[#c2985b]">
                Trusted access
              </span>
              <h1
                className="mt-4 text-4xl md:text-6xl leading-[1.02] tracking-[-0.02em] text-[#46321d] text-balance"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Sign in to the family archive
              </h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="md:col-span-4 md:col-start-9 self-end"
            >
              <p
                className="text-base md:text-lg leading-relaxed text-[#46321d]/70"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                This area is reserved for family administrators who help keep our history,
                photographs, and stories accurate and safe.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Login form section */}
        <section className="py-20 md:py-28 px-6 md:px-16">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className="md:col-span-6 md:col-start-2 bg-white rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.12)] p-8 md:p-10 border border-[#c2985b]/15"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-[10px] bg-[#c2985b]/10 flex items-center justify-center">
                  <Lock size={18} className="text-[#c2985b]" />
                </div>
                <h2
                  className="text-2xl text-[#46321d]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Admin sign in
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs uppercase tracking-[0.08em] font-medium text-[#46321d]/70 mb-2"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#46321d]/40" />
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@family.com…"
                      className="w-full pl-11 pr-4 py-3 rounded-[12px] border border-[#c2985b]/30 bg-[#f3eee5]/40 text-[#46321d] placeholder:text-[#46321d]/35 focus:outline-none focus:ring-2 focus:ring-[#c2985b]/50 focus:border-[#c2985b] transition-colors"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="password"
                      className="block text-xs uppercase tracking-[0.08em] font-medium text-[#46321d]/70"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Password
                    </label>
                    <Link
                      to="/signup"
                      className="text-xs text-[#c2985b] hover:text-[#46321d] transition-colors"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                      onClick={(e) => {
                        e.preventDefault();
                        setError('Password reset isn’t available yet — please contact a family admin directly.');
                      }}
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#46321d]/40" />
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password…"
                      className="w-full pl-11 pr-11 py-3 rounded-[12px] border border-[#c2985b]/30 bg-[#f3eee5]/40 text-[#46321d] placeholder:text-[#46321d]/35 focus:outline-none focus:ring-2 focus:ring-[#c2985b]/50 focus:border-[#c2985b] transition-colors"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#46321d]/40 hover:text-[#46321d] transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="text-sm text-[#a1402f] bg-[#a1402f]/10 rounded-[10px] px-4 py-3"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {error}
                  </motion.p>
                )}

                <div className="flex items-center gap-3 pt-2">
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#46321d] text-[#f3eee5] px-6 py-3 font-medium disabled:opacity-60 transition-colors"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {submitting ? 'Signing in…' : 'Log in'}
                    <ArrowRight size={16} />
                  </motion.button>
                  <Link
                    to="/"
                    className="rounded-full border border-[#46321d]/25 text-[#46321d] px-6 py-3 font-medium hover:bg-[#46321d]/5 transition-colors"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Cancel
                  </Link>
                </div>
              </form>

              <p
                className="mt-8 text-sm text-[#46321d]/60 text-center"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                New family admin?{' '}
                <Link to="/signup" className="text-[#c2985b] hover:text-[#46321d] transition-colors font-medium">
                  Request an account
                </Link>
              </p>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="md:col-span-3 md:col-start-9 space-y-4"
            >
              <div className="rounded-[20px] bg-[#e6d3ad]/40 border border-[#c2985b]/20 p-6">
                <h3
                  className="text-lg text-[#46321d] mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Why we ask
                </h3>
                <p
                  className="text-sm leading-relaxed text-[#46321d]/70"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Only signed-in admins can add relatives, upload photographs, or edit
                  stories — everyone else can browse freely without an account.
                </p>
              </div>
              <div className="rounded-[20px] bg-white border border-[#c2985b]/15 shadow-[0_4px_12px_rgba(0,0,0,0.08)] p-6">
                <h3
                  className="text-lg text-[#46321d] mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Need access?
                </h3>
                <p
                  className="text-sm leading-relaxed text-[#46321d]/70"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Ask an existing family admin to invite you, or{' '}
                  <Link to="/signup" className="text-[#c2985b] hover:text-[#46321d] transition-colors">
                    create a request
                  </Link>{' '}
                  of your own.
                </p>
              </div>
            </motion.aside>
          </div>
        </section>

        {/* Stat band — large numerals */}
        <section className="py-16 md:py-20 px-6 md:px-16 bg-[#46321d] text-[#f3eee5]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <span
                className="block text-5xl md:text-6xl leading-none"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                100%
              </span>
              <p
                className="mt-3 text-sm uppercase tracking-[0.1em] text-[#f3eee5]/60"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Invite-only, never public
              </p>
            </div>
            <div className="md:col-span-4">
              <span
                className="block text-5xl md:text-6xl leading-none"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                0
              </span>
              <p
                className="mt-3 text-sm uppercase tracking-[0.1em] text-[#f3eee5]/60"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Photos ever shared with advertisers
              </p>
            </div>
            <div className="md:col-span-4">
              <span
                className="block text-5xl md:text-6xl leading-none"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                24/7
              </span>
              <p
                className="mt-3 text-sm uppercase tracking-[0.1em] text-[#f3eee5]/60"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Archive access once you're approved
              </p>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="py-14 md:py-16 px-6 md:px-16 border-b border-[#c2985b]/25">
          <div className="max-w-6xl mx-auto">
            <p
              className="text-xs uppercase tracking-[0.14em] font-medium text-[#c2985b] mb-6"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Why families trust this archive
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5">
              {trustPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-sm text-[#46321d]/75"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <ShieldCheck size={16} className="text-[#c2985b] mt-0.5 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Editorial text block */}
        <section className="py-20 md:py-28 px-6 md:px-16">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 md:col-start-2">
              <h2
                className="text-3xl md:text-4xl leading-tight text-[#46321d]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Stewardship, not surveillance
              </h2>
            </div>
            <div className="md:col-span-5 md:col-start-7">
              <p
                className="text-base md:text-lg leading-relaxed text-[#46321d]/70"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Signing in isn't about gatekeeping the past — it's about giving a small
                circle of trusted relatives the tools to care for it responsibly. Every
                change made while signed in is tied to a real person in the family, so
                the archive stays accurate for generations who haven't been born yet.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ accordion */}
        <section className="py-20 md:py-28 px-6 md:px-16 bg-[#e6d3ad]/30 border-t border-[#c2985b]/25">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <span className="text-xs uppercase tracking-[0.14em] font-medium text-[#c2985b]">
                Common questions
              </span>
              <h2
                className="mt-4 text-3xl md:text-4xl leading-tight text-[#46321d]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Before you sign in
              </h2>
            </div>
            <div className="md:col-span-7 md:col-start-6 divide-y divide-[#c2985b]/25">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left"
                    >
                      <span
                        className="text-lg text-[#46321d]"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {item.q}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`flex-shrink-0 text-[#c2985b] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                        className="mt-3 text-sm leading-relaxed text-[#46321d]/70 overflow-hidden"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {item.a}
                      </motion.p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
