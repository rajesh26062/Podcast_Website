import { useState } from 'react';
import { Mail, Sparkles, CheckCircle2, Send } from 'lucide-react';

export default function ConnectSection() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('idle');
  const [newsletterError, setNewsletterError] = useState('');

  const [pitchForm, setPitchForm] = useState({
    name: '',
    email: '',
    type: 'Guest Nomination',
    topic: '',
    notes: '',
  });
  const [pitchStatus, setPitchStatus] = useState('idle');
  const [pitchError, setPitchError] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned || !cleaned.includes('@')) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterStatus('submitted');
    setNewsletterEmail('');
  };

  const handlePitchSubmit = (e) => {
    e.preventDefault();
    if (!pitchForm.name.trim() || !pitchForm.email.includes('@') || !pitchForm.topic.trim()) {
      setPitchError('Please include your name, a valid email, and a short topic or guest name.');
      return;
    }
    setPitchError('');
    setPitchStatus('submitted');
  };

  return (
    <section id="connect" className="connect-section">
      <div className="container connect-grid">
        {/* Newsletter Signup Card */}
        <div className="connect-card">
          <div className="eyebrow section-eyebrow-dark">
            <Mail size={14} />
            <span>Sunday Tape Notes</span>
          </div>
          <h2>One thoughtful letter every Sunday morning.</h2>
          <p>
            Join 14,800+ listeners receiving early episode transcripts, book recommendations from guests, and behind-the-scenes studio essays.
          </p>

          <ul className="newsletter-perks">
            <li>
              <Sparkles size={15} />
              <span>Full episode transcripts &amp; curated reading lists</span>
            </li>
            <li>
              <Sparkles size={15} />
              <span>Early access to live Brooklyn studio tapings</span>
            </li>
            <li>
              <Sparkles size={15} />
              <span>Zero spam, zero tracking pixels—unsubscribe anytime</span>
            </li>
          </ul>

          {newsletterStatus === 'submitted' ? (
            <div className="form-success-box" role="status">
              <strong>
                <CheckCircle2 size={18} color="#5c7a67" />
                <span>You’re on the list!</span>
              </strong>
              <span>
                Watch your inbox this Sunday for our next studio dispatch and archive index.
              </span>
              <div style={{ marginTop: '0.85rem' }}>
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem' }}
                  onClick={() => setNewsletterStatus('idle')}
                >
                  Add Another Email
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="form-stack" noValidate>
              <div className="field-group">
                <label htmlFor="newsletter-email" className="field-label">
                  Email Address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  className="field-input"
                  placeholder="you@domain.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
              </div>
              {newsletterError && <p className="form-error-msg">{newsletterError}</p>}
              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                <Mail size={16} />
                <span>Subscribe to Tape Notes</span>
              </button>
            </form>
          )}
        </div>

        {/* Contact & Guest Pitch Form */}
        <div className="connect-card">
          <div className="eyebrow section-eyebrow-dark">
            <Send size={14} />
            <span>Studio Desk · Contact &amp; Booking</span>
          </div>
          <h3>Pitch a Guest, Question, or Collaboration</h3>
          <p>
            Have someone with an unforgettable craft story, a listener question for our Q&amp;A tape, or a sponsorship inquiry? Send a note directly to Julian &amp; the production desk.
          </p>

          {pitchStatus === 'submitted' ? (
            <div className="form-success-box" role="status">
              <strong>
                <CheckCircle2 size={18} color="#5c7a67" />
                <span>Note received at Studio B</span>
              </strong>
              <span>
                Thanks, {pitchForm.name}! Our producers review every guest pitch and listener note weekly and will reply to {pitchForm.email}.
              </span>
              <div style={{ marginTop: '0.9rem' }}>
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem' }}
                  onClick={() => {
                    setPitchForm({
                      name: '',
                      email: '',
                      type: 'Guest Nomination',
                      topic: '',
                      notes: '',
                    });
                    setPitchStatus('idle');
                  }}
                >
                  Send Another Note
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePitchSubmit} className="form-stack" noValidate>
              <div className="field-row-2">
                <div className="field-group">
                  <label htmlFor="pitch-name" className="field-label">
                    Your Name
                  </label>
                  <input
                    id="pitch-name"
                    type="text"
                    className="field-input"
                    placeholder="Alex Rivera"
                    value={pitchForm.name}
                    onChange={(e) => setPitchForm({ ...pitchForm, name: e.target.value })}
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="pitch-email" className="field-label">
                    Your Email
                  </label>
                  <input
                    id="pitch-email"
                    type="email"
                    className="field-input"
                    placeholder="alex@studio.com"
                    value={pitchForm.email}
                    onChange={(e) => setPitchForm({ ...pitchForm, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="field-row-2">
                <div className="field-group">
                  <label htmlFor="pitch-type" className="field-label">
                    Inquiry Type
                  </label>
                  <select
                    id="pitch-type"
                    className="field-select"
                    value={pitchForm.type}
                    onChange={(e) => setPitchForm({ ...pitchForm, type: e.target.value })}
                  >
                    <option value="Guest Nomination">Guest Nomination</option>
                    <option value="Listener Question">Listener Question</option>
                    <option value="Sponsor Inquiry">Sponsor / Brand Partnership</option>
                    <option value="Press & Live Events">Press &amp; Live Events</option>
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="pitch-topic" className="field-label">
                    Guest Name or Subject
                  </label>
                  <input
                    id="pitch-topic"
                    type="text"
                    className="field-input"
                    placeholder="e.g. Acoustic luthier in Kyoto"
                    value={pitchForm.topic}
                    onChange={(e) => setPitchForm({ ...pitchForm, topic: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="pitch-notes" className="field-label">
                  Why This Story Matters (Links &amp; Context)
                </label>
                <textarea
                  id="pitch-notes"
                  className="field-textarea"
                  placeholder="Share background, recent work, or what you'd love to hear explored in conversation..."
                  value={pitchForm.notes}
                  onChange={(e) => setPitchForm({ ...pitchForm, notes: e.target.value })}
                />
              </div>

              {pitchError && <p className="form-error-msg">{pitchError}</p>}

              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                <Send size={15} />
                <span>Send to Production Desk</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
