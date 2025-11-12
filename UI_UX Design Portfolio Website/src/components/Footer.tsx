import { Mail, Linkedin, Github, Dribbble } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Dribbble, label: 'Dribbble', href: '#' },
    { icon: Github, label: 'GitHub', href: '#' },
    { icon: Mail, label: 'Email', href: 'mailto:sarah.chen@example.com' },
  ];

  return (
    <footer className="bg-white border-t" style={{ borderColor: 'var(--portfolio-muted)' }}>
      <div className="max-w-[1440px] mx-auto px-20 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div>
            <h3 style={{ color: 'var(--portfolio-primary)' }}>Sarah Chen</h3>
            <p className="mt-2 opacity-70">UI/UX Designer</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="transition-all hover:scale-110"
                style={{ color: 'var(--portfolio-text)' }}
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t text-center opacity-70" style={{ borderColor: 'var(--portfolio-muted)' }}>
          <small>© {currentYear} Sarah Chen. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}
