import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiSend, FiCheck } from 'react-icons/fi';
import { personal } from '../data';
import SEO from '../components/seo/SEO';
import SectionHeader from '../components/ui/SectionHeader';
import styles from './Contact.module.css';

const socials = [
  { icon: <FiMail size={20} />, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
  { icon: <FiGithub size={20} />, label: 'GitHub', value: 'github.com/kufreeebebe', href: personal.github },
  { icon: <FiLinkedin size={20} />, label: 'LinkedIn', value: 'linkedin.com/in/kufree-ebebe', href: personal.linkedin },
  { icon: <FiTwitter size={20} />, label: 'Twitter / X', value: '@kufreeebebe', href: personal.twitter },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email address';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(err => ({ ...err, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setStatus('loading');
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    setStatus('success');
  };

  return (
    <>
      <SEO
        title="Contact"
        path="/contact"
        description="Contact Kufree Ebebe for React Native, Expo, iOS, Android, mobile app development, platform integrations, and App Store launch support."
        keywords={['contact mobile developer', 'hire React Native developer', 'mobile app consultant']}
      />
      <section className={styles.page}>
        <div className={styles.inner}>
        <SectionHeader
          label="Contact"
          title="Let's build mobile apps"
          subtitle="Have a mobile app idea, integration, or need App Store help? Let's chat."
          center
        />

        <div className={styles.layout}>
          {/* Contact info */}
          <div className={styles.info}>
            <div className={styles.availability}>
              <span className={styles.availDot} />
              <div>
                <p className={styles.availTitle}>Available for work</p>
                <p className={styles.availSub}>Open to full-time, contract, and freelance engagements</p>
              </div>
            </div>

            <div className={styles.socials}>
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialItem}
                  aria-label={`${s.label}: ${s.value}`}
                >
                  <span className={styles.socialIcon}>{s.icon}</span>
                  <div>
                    <p className={styles.socialLabel}>{s.label}</p>
                    <p className={styles.socialValue}>{s.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className={styles.response}>
              <p className={styles.responseTitle}>⚡ Fast response</p>
              <p className={styles.responseSub}>I typically respond within 24 hours.</p>
            </div>
          </div>

          {/* Form */}
          <div className={styles.formWrapper}>
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  className={styles.success}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.div
                    className={styles.successIcon}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
                  >
                    <FiCheck size={32} />
                  </motion.div>
                  <h3 className={styles.successTitle}>Message sent!</h3>
                  <p className={styles.successSub}>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                  <button className={styles.resetBtn} onClick={() => { setStatus('idle'); setForm({ name: '', email: '', subject: '', message: '' }); }}>
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className={styles.form}
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className={styles.row}>
                    <Field label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} placeholder="Your full name" />
                    <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="you@company.com" />
                  </div>
                  <Field label="Subject" name="subject" value={form.subject} onChange={handleChange} error={errors.subject} placeholder="What's this about?" />
                  <Field label="Message" name="message" as="textarea" value={form.message} onChange={handleChange} error={errors.message} placeholder="Tell me about your project, timeline, and budget..." />

                  <button
                    type="submit"
                    className={styles.submitBtn}
                    disabled={status === 'loading'}
                    aria-label="Send message"
                  >
                    {status === 'loading' ? (
                      <span className={styles.spinner} aria-hidden="true" />
                    ) : (
                      <>
                        <FiSend size={16} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = 'text', as, value, onChange, error, placeholder }) {
  const Tag = as || 'input';
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={name}>{label}</label>
      <Tag
        id={name}
        name={name}
        type={as ? undefined : type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${styles.input} ${as === 'textarea' ? styles.textarea : ''} ${error ? styles.inputError : ''}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        rows={as === 'textarea' ? 5 : undefined}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${name}-error`}
            className={styles.error}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
