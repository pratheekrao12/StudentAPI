import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownRight, ArrowRight, BadgeCheck, BookOpenCheck, Database,
  GraduationCap, Search, ShieldCheck, UserRoundCheck,
} from 'lucide-react';
import { createStudent, getToken } from '../api/studentService';
import { Badge, Button, Card, ThemeToggle } from '../components/UI';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Private by design',
    description: 'Role-based access keeps every student record in the right hands.',
  },
  {
    icon: Search,
    title: 'Find the details',
    description: 'Search, sort and move through records without the busywork.',
  },
  {
    icon: UserRoundCheck,
    title: 'Built for your team',
    description: 'A shared workspace for the people who support students every day.',
  },
  {
    icon: Database,
    title: 'One reliable record',
    description: 'Keep enrollment, contact details and academic progress together.',
  },
];

export default function HomePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  const isLoggedIn = Boolean(getToken());

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      const payload = {
        name: name.trim(),
        email: email.trim() || undefined,
        rollNumber: rollNumber.trim() || undefined,
      };
      if (payload.name.length < 2) {
        throw new Error('Please enter a name with at least 2 characters.');
      }
      const res = await createStudent(payload);
      setStatus('success');
      setFeedback(`Student registered successfully! Record ID: ${res.id}`);
      setName('');
      setEmail('');
      setRollNumber('');
    } catch (err) {
      setStatus('error');
      setFeedback(err.message || 'Registration failed. Please check the entered details.');
    }
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand" aria-label="Folio home">
            <span className="brand-mark" aria-hidden="true"><GraduationCap size={21} /></span>
            <span className="brand-copy">folio<span className="brand-sub">Student records, thoughtfully organized</span></span>
          </Link>
          <nav className="nav-actions" aria-label="Main navigation">
            <Link to="/" className="nav-link" aria-current="page">Home</Link>
            {isLoggedIn && <Link to="/dashboard" className="nav-link">Workspace</Link>}
            <ThemeToggle />
            <Link to={isLoggedIn ? '/dashboard' : '/login'} className="btn btn-primary btn-sm">
              {isLoggedIn ? 'Open workspace' : 'Sign in'}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <main className="home-main">
        <div className="container">
          <div className="hero-grid">
            <section className="hero-copy" aria-labelledby="home-title">
              <div className="hero-eyebrow">
                <Badge tone="teal"><BookOpenCheck size={13} /> A calmer way to manage student life</Badge>
              </div>
              <h1 className="hero-title" id="home-title">
                Good work starts with <span>knowing them.</span>
              </h1>
              <p className="hero-desc">
                One considered place for the people, progress and details behind every student.
                Less admin to carry. More room to make a difference.
              </p>
              <div className="hero-actions">
                <Link to={isLoggedIn ? '/dashboard' : '/login'} className="btn btn-primary">
                  Go to your workspace <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a href="#student-registration" className="btn btn-outline">
                  Add a student <ArrowDownRight size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="hero-proof"><BadgeCheck size={16} aria-hidden="true" /> Thoughtful tools for the people behind student success</div>

              <h2 className="feature-heading">Made for the everyday</h2>
              <div className="feature-grid">
                {FEATURES.map(({ icon: Icon, title, description }) => (
                  <article className="feature-item" key={title}>
                    <span className="feature-icon"><Icon size={18} aria-hidden="true" /></span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </section>

            <Card className="registration-card" id="student-registration">
              <div className="registration-intro">
                <Badge tone="primary"><GraduationCap size={13} /> New student</Badge>
                <h2>Start with a name.</h2>
                <p>Create a student record. You can add email and roll number now or later.</p>
              </div>

              {status === 'success' && <div className="alert alert-success" role="status">{feedback}</div>}
              {status === 'error' && <div className="alert alert-error" role="alert">{feedback}</div>}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="register-name">Student name <span aria-hidden="true">*</span></label>
                  <input
                    id="register-name"
                    className="form-input"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="e.g. Alex Morgan"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    aria-describedby="register-name-hint"
                  />
                  <span className="form-hint" id="register-name-hint">Enter at least 2 characters.</span>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="register-email">Student email</label>
                  <input
                    id="register-email"
                    type="email"
                    className="form-input"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="student@example.edu"
                    autoComplete="email"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="register-roll">Roll number</label>
                  <input
                    id="register-roll"
                    className="form-input mono"
                    value={rollNumber}
                    onChange={(event) => setRollNumber(event.target.value)}
                    placeholder="e.g. STU2025001"
                  />
                </div>
                <Button type="submit" variant="accent" disabled={status === 'loading'} className="w-full">
                  {status === 'loading' ? <><span className="spinner" /> Saving record…</> : <>Create student record <ArrowRight size={16} /></>}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </main>
      <footer className="home-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} folio student workspace</span>
          <span>Keep the focus on the people, not the paperwork.</span>
        </div>
      </footer>
    </>
  );
}
