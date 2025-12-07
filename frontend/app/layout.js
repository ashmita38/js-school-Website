import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/globals.css';

export const metadata = {
  title: 'Vidya Shilpa Academy - Excellence in Education',
  description: 'Welcome to Vidya Shilpa Academy, committed to providing quality education and nurturing young minds.',
}

export default function RootLayout({ children }) {
 return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
