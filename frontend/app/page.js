import Gallery from '../components/Gallery';
import PhotoCarousel from '../components/PhotoCarousel';
import ContactForm from '../components/ContactForm';

export default function Home() {
  return (
    <main style={{ minHeight: '100vh' }}>
      {/* Photo Carousel */}
      <PhotoCarousel />

      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '2rem 2rem',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '1.6rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Vidya Shilpa Academy
        </h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>
          Building Tomorrow's Leaders Through Quality Education
        </p>
        <a href="#about" style={{
          display: 'inline-block',
          background: 'white',
          color: '#667eea',
          padding: '0.75rem 1.5rem',
          fontSize: '1rem',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: 'bold',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          transition: 'transform 0.3s ease',
          textDecoration: 'none'
        }}>
          Learn More
        </a>
      </section>

      {/* About Section */}
      <section id="about" style={{
        padding: '3rem 2rem',
        maxWidth: '1100px',
        margin: '0 auto'
      }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: '#0b5394', textAlign: 'center', fontWeight: 'bold' }}>
          Our Educational Approach
        </h2>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
          gap: '1.25rem',
          marginBottom: '1rem'
        }}>
          {/* Academic Development */}
          <div style={{ 
            background: 'white', 
            padding: '1.25rem', 
            borderRadius: '8px', 
            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            transition: 'transform 0.3s ease'
          }}>
            <h3 style={{ color: '#0b5394', fontSize: '1.1rem', marginBottom: '0.75rem', fontWeight: 'bold' }}>
              📚 Academic Development
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, color: '#555', lineHeight: '1.6', fontSize: '0.875rem' }}>
              <li style={{ marginBottom: '0.35rem' }}>✓ Strong foundation in core subjects</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Activity-based learning</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Critical-thinking skills</li>
            </ul>
          </div>

          {/* Character & Moral Education */}
          <div style={{ 
            background: 'white', 
            padding: '1.25rem', 
            borderRadius: '8px', 
            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            transition: 'transform 0.3s ease'
          }}>
            <h3 style={{ color: '#0b5394', fontSize: '1.1rem', marginBottom: '0.75rem', fontWeight: 'bold' }}>
              💎 Character & Moral Education
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, color: '#555', lineHeight: '1.6', fontSize: '0.875rem' }}>
              <li style={{ marginBottom: '0.35rem' }}>✓ Honesty, discipline & kindness</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Respect for all</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Teamwork and cooperation</li>
            </ul>
          </div>

          {/* Physical & Mental Well-being */}
          <div style={{ 
            background: 'white', 
            padding: '1.25rem', 
            borderRadius: '8px', 
            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            transition: 'transform 0.3s ease'
          }}>
            <h3 style={{ color: '#0b5394', fontSize: '1.1rem', marginBottom: '0.75rem', fontWeight: 'bold' }}>
              💪 Physical & Mental Well-being
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, color: '#555', lineHeight: '1.6', fontSize: '0.875rem' }}>
              <li style={{ marginBottom: '0.35rem' }}>✓ Sports, yoga & PT activities</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Health & hygiene education</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Emotional well-being focus</li>
            </ul>
          </div>

          {/* Creativity & Co-curricular */}
          <div style={{ 
            background: 'white', 
            padding: '1.25rem', 
            borderRadius: '8px', 
            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            transition: 'transform 0.3s ease'
          }}>
            <h3 style={{ color: '#0b5394', fontSize: '1.1rem', marginBottom: '0.75rem', fontWeight: 'bold' }}>
              🎨 Creativity & Co-curricular
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, color: '#555', lineHeight: '1.6', fontSize: '0.875rem' }}>
              <li style={{ marginBottom: '0.35rem' }}>✓ Art, music, dance & craft</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Storytelling, quiz & drama</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Inter-class events</li>
            </ul>
          </div>

          {/* Digital & Practical Skills */}
          <div style={{ 
            background: 'white', 
            padding: '1.25rem', 
            borderRadius: '8px', 
            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            transition: 'transform 0.3s ease'
          }}>
            <h3 style={{ color: '#0b5394', fontSize: '1.1rem', marginBottom: '0.75rem', fontWeight: 'bold' }}>
              💻 Digital & Practical Skills
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, color: '#555', lineHeight: '1.6', fontSize: '0.875rem' }}>
              <li style={{ marginBottom: '0.35rem' }}>✓ Basic computer knowledge</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Safe technology use</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Digital learning tools</li>
            </ul>
          </div>

          {/* Cultural & Social Awareness */}
          <div style={{ 
            background: 'white', 
            padding: '1.25rem', 
            borderRadius: '8px', 
            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            transition: 'transform 0.3s ease'
          }}>
            <h3 style={{ color: '#0b5394', fontSize: '1.1rem', marginBottom: '0.75rem', fontWeight: 'bold' }}>
              🌍 Cultural & Social Awareness
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, color: '#555', lineHeight: '1.6', fontSize: '0.875rem' }}>
              <li style={{ marginBottom: '0.35rem' }}>✓ Celebrate cultural festivals</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Respect for diversity</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Field trips & real-world learning</li>
            </ul>
          </div>

          {/* Environment & Responsibility */}
          <div style={{ 
            background: 'white', 
            padding: '1.25rem', 
            borderRadius: '8px', 
            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            transition: 'transform 0.3s ease'
          }}>
            <h3 style={{ color: '#0b5394', fontSize: '1.1rem', marginBottom: '0.75rem', fontWeight: 'bold' }}>
              🌱 Environment & Responsibility
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, color: '#555', lineHeight: '1.6', fontSize: '0.875rem' }}>
              <li style={{ marginBottom: '0.35rem' }}>✓ Cleanliness practices</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Plant trees & maintain gardens</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Recycling & eco-awareness</li>
            </ul>
          </div>

          {/* Safe & Supportive Environment */}
          <div style={{ 
            background: 'white', 
            padding: '1.25rem', 
            borderRadius: '8px', 
            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            transition: 'transform 0.3s ease'
          }}>
            <h3 style={{ color: '#0b5394', fontSize: '1.1rem', marginBottom: '0.75rem', fontWeight: 'bold' }}>
              🛡️ Safe & Supportive Environment
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, color: '#555', lineHeight: '1.6', fontSize: '0.875rem' }}>
              <li style={{ marginBottom: '0.35rem' }}>✓ Anti-bullying policies</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Safe school environment</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Teacher-parent communication</li>
            </ul>
          </div>

          {/* Parent Engagement */}
          <div style={{ 
            background: 'white', 
            padding: '1.25rem', 
            borderRadius: '8px', 
            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            transition: 'transform 0.3s ease'
          }}>
            <h3 style={{ color: '#0b5394', fontSize: '1.1rem', marginBottom: '0.75rem', fontWeight: 'bold' }}>
              👨‍👩‍👧 Parent Engagement
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, color: '#555', lineHeight: '1.6', fontSize: '0.875rem' }}>
              <li style={{ marginBottom: '0.35rem' }}>✓ Parent-teacher meetings</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Progress sharing</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Parent workshops</li>
            </ul>
          </div>

          {/* Personal Development */}
          <div style={{ 
            background: 'white', 
            padding: '1.25rem', 
            borderRadius: '8px', 
            boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            transition: 'transform 0.3s ease'
          }}>
            <h3 style={{ color: '#0b5394', fontSize: '1.1rem', marginBottom: '0.75rem', fontWeight: 'bold' }}>
              🌟 Personal Development
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, color: '#555', lineHeight: '1.6', fontSize: '0.875rem' }}>
              <li style={{ marginBottom: '0.35rem' }}>✓ Confidence-building activities</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Leadership opportunities</li>
              <li style={{ marginBottom: '0.35rem' }}>✓ Talent discovery & nurturing</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section id="gallery" style={{
        padding: '0 2rem 3rem 2rem',
        background: '#f8f9fa'
      }}>
        <Gallery />
      </section>

      {/* Contact Section */}
      <section id="contact" style={{
        padding: '3rem 2rem',
        background: 'white'
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#0b5394', textAlign: 'center' }}>
            Contact Us
          </h2>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem', fontSize: '0.95rem' }}>
            Get in touch with us for admissions or inquiries
          </p>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
