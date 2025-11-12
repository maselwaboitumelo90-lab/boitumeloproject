import { Mail, Linkedin, Github, Dribbble, ArrowDown } from 'lucide-react';
import { CTAButton } from './CTAButton';
import { ProjectCard } from './ProjectCard';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onNavigate: (section: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center pt-20">
        <div className="max-w-[1440px] mx-auto px-20 w-full">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <div className="mb-4">
                <span
                  className="px-4 py-2 rounded-full inline-block"
                  style={{
                    backgroundColor: 'var(--portfolio-muted)',
                    color: 'var(--portfolio-primary)',
                  }}
                >
                  UI/UX Designer
                </span>
              </div>
              
              <h1 className="mb-6">
                Hi, I'm Sarah Chen
              </h1>
              
              <p className="mb-8 opacity-70 max-w-xl">
                I craft delightful digital experiences through user-centered design. 
                Specializing in transforming complex problems into simple, elegant solutions 
                that users love.
              </p>

              <div className="flex flex-wrap gap-4">
                <CTAButton onClick={() => onNavigate('work')}>
                  View My Work
                </CTAButton>
                <CTAButton variant="secondary" onClick={() => onNavigate('contact')}>
                  Get in Touch
                </CTAButton>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-6 mt-12">
                {[
                  { icon: Linkedin, label: 'LinkedIn' },
                  { icon: Dribbble, label: 'Dribbble' },
                  { icon: Github, label: 'GitHub' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    aria-label={social.label}
                    className="transition-all hover:scale-110"
                    style={{ color: 'var(--portfolio-text)' }}
                  >
                    <social.icon size={24} />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full blur-3xl opacity-20"
                style={{ backgroundColor: 'var(--portfolio-primary)' }}
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1521391406205-4a6af174a4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVSSUyMFVYJTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MjgzMzgyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Design workspace"
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center mt-16 animate-bounce">
            <ArrowDown size={32} style={{ color: 'var(--portfolio-primary)' }} />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="mb-6">About Me</h2>
            <p className="mb-8 opacity-70">
              With over 5 years of experience in UI/UX design, I specialize in creating 
              human-centered digital experiences. My approach combines design thinking 
              methodology with data-driven insights to deliver solutions that are both 
              beautiful and functional.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {[
                { number: '50+', label: 'Projects Completed' },
                { number: '5+', label: 'Years Experience' },
                { number: '30+', label: 'Happy Clients' },
                { number: '15+', label: 'Awards Won' },
              ].map((stat) => (
                <div key={stat.label}>
                  <h2 style={{ color: 'var(--portfolio-primary)' }}>{stat.number}</h2>
                  <p className="mt-2 opacity-70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section id="work" className="py-24">
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="text-center mb-16">
            <h2 className="mb-4">Featured Work</h2>
            <p className="opacity-70 max-w-2xl mx-auto">
              Explore my latest projects showcasing end-to-end design processes 
              and user-centered solutions.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <ProjectCard
              title="FinanceFlow - Financial Management App"
              description="A comprehensive financial management application designed to help users track expenses, manage budgets, and achieve their financial goals through an intuitive and engaging interface."
              tags={['Mobile App', 'FinTech', 'iOS & Android']}
              imageUrl="https://images.unsplash.com/photo-1629697776809-f37ceac39e77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBtb2NrdXB8ZW58MXx8fHwxNzYyODU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              onClick={() => onNavigate('case-study')}
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="mb-6">Let's Work Together</h2>
            <p className="mb-8 opacity-70">
              I'm always interested in hearing about new projects and opportunities. 
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="mailto:sarah.chen@example.com"
                className="flex items-center gap-3 px-8 py-4 rounded-lg transition-all hover:scale-105 hover:shadow-lg"
                style={{
                  backgroundColor: 'var(--portfolio-primary)',
                  color: 'white',
                }}
              >
                <Mail size={20} />
                <span>sarah.chen@example.com</span>
              </a>
            </div>

            {/* Contact Social Links */}
            <div className="flex items-center justify-center gap-8 mt-12">
              {[
                { icon: Linkedin, label: 'LinkedIn', url: '#' },
                { icon: Dribbble, label: 'Dribbble', url: '#' },
                { icon: Github, label: 'GitHub', url: '#' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  className="flex flex-col items-center gap-2 transition-all hover:scale-110"
                  style={{ color: 'var(--portfolio-text)' }}
                >
                  <social.icon size={28} />
                  <small>{social.label}</small>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
