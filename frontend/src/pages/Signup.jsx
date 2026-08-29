import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Header from '../components/Header';
import Seo from '../components/Seo';



export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', inviteCode: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: 'Who can request admin access?',
      a: 'Any relative holding a valid family invite code. Invite codes are issued by an existing admin and are not publicly distributed.',
    },
    {
      q: 'What can admins do that other visitors cannot?',
      a: 'Admins can add and edit relatives, upload photographs, record life events, and manage albums and stories across the archive.',
    },
    {
      q: 'Is my information kept private?',
      a: 'Yes. Your details are only used to review your request and are handled according to the privacy preferences set by other admins.',
    },
    {
      q: 'What happens after I submit the form?',
      a: 'Your request is noted locally for review by an existing admin. You will be able to sign in once your account is approved.',
    },
  ];

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Please tell us your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address.';
    if (!form.inviteCode.trim()) e.inviteCode = 'An invite code is required to join as an admin.';
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (form.confirm !== form.password) e.confirm = 'Passwords don\u2019t match.';
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSubmitted(true);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f3eee5]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Seo
        title="Request Admin Access — Heritage Archive"
        description="Request an admin invitation to help steward the Heritage Archive — add relatives, upload photographs, and preserve family stories."
        canonical="https://heritage-archive-works.preview.imagine.bo/signup"
      />
      <Header />

      <main className="flex-1">
        <section className="relative pt-28 md:pt-36 pb-24 px-6 md:px-16 overflow-hidden">
          {/* decorative tint field, no photography per media rhythm */}
          <div
            className="absolute -top-24 -right-32 w-[560px] h-[560px] rounded-full blur-3xl opacity-20"
            style={{ background: '#c2985b' }}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full blur-3xl opacity-10"
            style={{ background: '#46321d' }}
            aria-hidden="true"
          />

          <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-10">
            {/* Staggered / asymmetric header block */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="md:col-start-1 md:col-span-6"
            >
              <span
                className="inline-block text-xs uppercase tracking-[0.14em] font-medium px-3 py-1 rounded-full mb-6"
                style={{ background: '#e6d3ad', color: '#46321d' }}
              >
                Invitation Only
              </span>
              <h1
                className="text-balance font-semibold leading-[1.02] tracking-[-0.02em]"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: '#46321d',
                  fontSize: 'clamp(2.5rem, 5.5vw, 4.25rem)',
                }}
              >
                Become a Steward of Our Family&rsquo;s Story
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="md:col-start-8 md:col-span-5 md:mt-10"
            >
              <p className="text-pretty text-base md:text-lg leading-relaxed" style={{ color: '#6b5a44' }}>
                Admin accounts let a trusted relative add people, upload photographs, and record the
                stories that don&rsquo;t live anywhere else. Registration is limited to those holding a
                family invite code &mdash; ask an existing admin if you don&rsquo;t have yours.
              </p>
              <p className="mt-6 text-sm" style={{ color: '#8a7a63' }}>
                Already have an account?{' '}
                <Link to="/login" className="underline underline-offset-2 hover:text-[#c2985b] transition-colors">
                  Log in here
                </Link>
                .
              </p>
            </motion.div>
          </div>
        </section>

        {/* What admins can do — icon feature row */}
        <section className="px-6 md:px-16 pb-24">
          <div className="max-w-6xl mx-auto">
            <h2
              className="text-2xl md:text-3xl font-semibold mb-10 text-balance"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: '#46321d' }}
            >
              What Admin Access Lets You Do
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Add & Edit Relatives', body: 'Create new profiles, correct dates, and link family relationships.' },
                { title: 'Upload Photographs', body: 'Contribute scanned photos and tag the people and places within them.' },
                { title: 'Record Family Stories', body: 'Write down memories and life events before they are lost to time.' },
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <span
                    className="w-11 h-11 rounded-full flex items-center justify-center font-['Cormorant_Garamond'] font-semibold"
                    style={{ background: '#e6d3ad', color: '#46321d' }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="font-medium" style={{ color: '#46321d' }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#6b5a44' }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works — horizontal numbered steps */}
        <section className="px-6 md:px-16 pb-24" style={{ background: '#ede4d1' }}>
          <div className="max-w-6xl mx-auto py-16">
            <h2
              className="text-2xl md:text-3xl font-semibold mb-10 text-balance"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: '#46321d' }}
            >
              How Registration Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                'Get an invite code from a current admin.',
                'Fill in your details and the code below.',
                'We note your request locally for review.',
                'Sign in once your account is approved.',
              ].map((step, i) => (
                <div key={i} className="relative pl-6 border-l-2" style={{ borderColor: '#c2985b' }}>
                  <span
                    className="absolute -left-[13px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold"
                    style={{ background: '#46321d', color: '#f3eee5' }}
                  >
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: '#6b5a44' }}>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form band, offset card treatment */}
        <section className="px-6 md:px-16 pb-28">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className="md:col-start-2 md:col-span-8 rounded-[20px] p-8 md:p-12"
              style={{ background: '#ffffff', boxShadow: '0 8px 24px rgba(70,50,29,0.10)' }}
            >
              {submitted ? (
                <div className="text-center py-10">
                  <div
                    className="mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: '#e6d3ad' }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 13l4 4L19 7" stroke="#46321d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h2
                    className="text-3xl font-semibold mb-3"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: '#46321d' }}
                  >
                    Request Received
                  </h2>
                  <p className="max-w-md mx-auto leading-relaxed mb-8" style={{ color: '#6b5a44' }}>
                    Thank you, {form.name.split(' ')[0] || 'friend'}. Your admin request has been noted locally.
                    Once account creation is enabled, you&rsquo;ll be able to sign in with this email.
                  </p>
                  <Link
                    to="/login"
                    className="inline-block px-7 py-3 rounded-full font-medium transition-transform hover:scale-[1.03] active:scale-[0.97]"
                    style={{ background: '#46321d', color: '#f3eee5' }}
                  >
                    Go to Login
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2
                    className="text-2xl md:text-3xl font-semibold mb-8"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: '#46321d' }}
                  >
                    Create Your Admin Account
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: '#46321d' }}>
                        Full Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        placeholder="Priya Nair…"
                        className="w-full px-4 py-3 rounded-[12px] outline-none transition-colors"
                        style={{
                          background: '#f3eee5',
                          border: `1px solid ${errors.name ? '#dd0000' : '#e6d3ad'}`,
                          color: '#46321d',
                        }}
                      />
                      {errors.name && <p className="mt-1 text-xs" style={{ color: '#dd0000' }}>{errors.name}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: '#46321d' }}>
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        placeholder="you@family.com…"
                        className="w-full px-4 py-3 rounded-[12px] outline-none transition-colors"
                        style={{
                          background: '#f3eee5',
                          border: `1px solid ${errors.email ? '#dd0000' : '#e6d3ad'}`,
                          color: '#46321d',
                        }}
                      />
                      {errors.email && <p className="mt-1 text-xs" style={{ color: '#dd0000' }}>{errors.email}</p>}
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="invite" className="block text-sm font-medium mb-2" style={{ color: '#46321d' }}>
                        Family Invite Code
                      </label>
                      <input
                        id="invite"
                        type="text"
                        value={form.inviteCode}
                        onChange={(e) => update('inviteCode', e.target.value)}
                        placeholder="e.g. HERITAGE-2024…"
                        className="w-full px-4 py-3 rounded-[12px] outline-none transition-colors"
                        style={{
                          background: '#f3eee5',
                          border: `1px solid ${errors.inviteCode ? '#dd0000' : '#e6d3ad'}`,
                          color: '#46321d',
                        }}
                      />
                      {errors.inviteCode && <p className="mt-1 text-xs" style={{ color: '#dd0000' }}>{errors.inviteCode}</p>}
                    </div>

                    <div>
                      <label htmlFor="password" className="block text-sm font-medium mb-2" style={{ color: '#46321d' }}>
                        Password
                      </label>
                      <input
                        id="password"
                        type="password"
                        value={form.password}
                        onChange={(e) => update('password', e.target.value)}
                        placeholder="At least 8 characters…"
                        className="w-full px-4 py-3 rounded-[12px] outline-none transition-colors"
                        style={{
                          background: '#f3eee5',
                          border: `1px solid ${errors.password ? '#dd0000' : '#e6d3ad'}`,
                          color: '#46321d',
                        }}
                      />
                      {errors.password && <p className="mt-1 text-xs" style={{ color: '#dd0000' }}>{errors.password}</p>}
                    </div>

                    <div>
                      <label htmlFor="confirm" className="block text-sm font-medium mb-2" style={{ color: '#46321d' }}>
                        Confirm Password
                      </label>
                      <input
                        id="confirm"
                        type="password"
                        value={form.confirm}
                        onChange={(e) => update('confirm', e.target.value)}
                        placeholder="Re-enter your password…"
                        className="w-full px-4 py-3 rounded-[12px] outline-none transition-colors"
                        style={{
                          background: '#f3eee5',
                          border: `1px solid ${errors.confirm ? '#dd0000' : '#e6d3ad'}`,
                          color: '#46321d',
                        }}
                      />
                      {errors.confirm && <p className="mt-1 text-xs" style={{ color: '#dd0000' }}>{errors.confirm}</p>}
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="mt-8 w-full md:w-auto px-8 py-3.5 rounded-full font-medium"
                    style={{ background: '#c2985b', color: '#fff' }}
                  >
                    Request Admin Access
                  </motion.button>

                  <p className="mt-5 text-xs leading-relaxed" style={{ color: '#8a7a63' }}>
                    By requesting access you agree to handle family information respectfully and in
                    accordance with the privacy preferences set by other admins.
                  </p>
                </form>
              )}
            </motion.div>

            {/* Small side note card, asymmetric companion */}
            <motion.aside
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="md:col-start-2 md:col-span-8 mt-2 rounded-[16px] px-6 py-5 flex items-start gap-4"
              style={{ background: '#e6d3ad33', border: '1px solid #e6d3ad' }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-0.5 flex-shrink-0">
                <circle cx="12" cy="12" r="9" stroke="#c2985b" strokeWidth="1.6" />
                <path d="M12 8v5" stroke="#c2985b" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="12" cy="16" r="0.9" fill="#c2985b" />
              </svg>
              <p className="text-sm leading-relaxed" style={{ color: '#6b5a44' }}>
                Don&rsquo;t have an invite code? Reach out to any current admin listed on the{' '}
                <Link to="/stories" className="underline underline-offset-2 hover:text-[#46321d] transition-colors">
                  Stories
                </Link>{' '}
                page, or ask a relative who manages the{' '}
                <Link to="/gallery" className="underline underline-offset-2 hover:text-[#46321d] transition-colors">
                  Gallery
                </Link>
                .
              </p>
            </motion.aside>
          </div>
        </section>
        {/* FAQ accordion — distinct composition, no cards */}
        <section className="px-6 md:px-16 pb-28">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-start-1 md:col-span-4">
              <h2
                className="text-2xl md:text-3xl font-semibold text-balance"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: '#46321d' }}
              >
                Common Questions
              </h2>
              <p className="mt-4 text-sm leading-relaxed" style={{ color: '#6b5a44' }}>
                A few things people ask before requesting admin access.
              </p>
            </div>

            <div className="md:col-start-6 md:col-span-7">
              {faqs.map((item, i) => {
                const open = openFaq === i;
                return (
                  <div key={i} className="border-t" style={{ borderColor: '#e6d3ad' }}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="w-full flex items-center justify-between gap-4 py-5 text-left"
                      aria-expanded={open}
                    >
                      <span className="font-medium" style={{ color: '#46321d' }}>{item.q}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          color: '#c2985b',
                          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.25s ease',
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {open && (
                      <p className="pb-5 text-sm leading-relaxed max-w-xl" style={{ color: '#6b5a44' }}>
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
              <div className="border-t" style={{ borderColor: '#e6d3ad' }} aria-hidden="true" />
            </div>
          </div>
        </section>
      </main>

      <section className="border-t px-6 md:px-16 py-8" style={{ borderColor: '#e6d3ad', background: '#f3eee5' }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3 text-sm" style={{ color: '#8a7a63' }}>
          <span>&copy; {new Date().getFullYear()} Heritage Archive. Preserving our family, one story at a time.</span>
          <Link to="/" className="underline underline-offset-2 hover:text-[#46321d] transition-colors">
            Return home
          </Link>
        </div>
      </section>
    </div>
  );
}
