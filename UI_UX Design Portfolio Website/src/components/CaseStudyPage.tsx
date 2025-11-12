import { ExternalLink, Users, Target, Lightbulb, Layers, TestTube } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function CaseStudyPage() {
  const designThinkingStages = [
    {
      icon: Users,
      title: 'Empathize',
      description: 'Conducted 15 user interviews and surveys with 200+ participants to understand financial management pain points. Key insights revealed users struggle with tracking multiple accounts and understanding spending patterns.',
      color: '#2B59C3',
    },
    {
      icon: Target,
      title: 'Define',
      description: 'Identified core user problems: difficulty tracking expenses across multiple accounts, lack of visual spending insights, and overwhelming traditional finance apps. Created user personas representing busy professionals and budget-conscious millennials.',
      color: '#FFC857',
    },
    {
      icon: Lightbulb,
      title: 'Ideate',
      description: 'Brainstormed 30+ feature ideas through collaborative workshops. Prioritized solutions focusing on simplicity, visual data representation, and automated categorization. Created low-fidelity wireframes for core user flows.',
      color: '#2B59C3',
    },
    {
      icon: Layers,
      title: 'Prototype',
      description: 'Developed high-fidelity interactive prototypes in Figma, focusing on intuitive navigation and data visualization. Designed a clean, modern interface with customizable dashboards and smart spending alerts.',
      color: '#FFC857',
    },
    {
      icon: TestTube,
      title: 'Test',
      description: 'Conducted usability testing with 20 users across 3 iterations. Gathered feedback on navigation flow, data comprehension, and feature discoverability. Refined design based on 85% positive task completion rates.',
      color: '#2B59C3',
    },
  ];

  const projectScreens = [
    {
      title: 'Login & Onboarding',
      imageUrl: 'https://images.unsplash.com/photo-1762330475080-fb8363563b5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpbiUyMHNjcmVlbiUyMGRlc2lnbnxlbnwxfHx8fDE3NjI5Mzg0ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Dashboard Overview',
      imageUrl: 'https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBhbmFseXRpY3MlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYyOTA1OTYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Analytics & Reports',
      imageUrl: 'https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBhbmFseXRpY3MlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYyOTA1OTYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'User Profile',
      imageUrl: 'https://images.unsplash.com/photo-1762340275855-ae8f4c2c144e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcHJvZmlsZSUyMGludGVyZmFjZXxlbnwxfHx8fDE3NjI5Mzg0ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Budget Planning',
      imageUrl: 'https://images.unsplash.com/photo-1629697776809-f37ceac39e77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBtb2NrdXB8ZW58MXx8fHwxNzYyODU4MDk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Wireframes',
      imageUrl: 'https://images.unsplash.com/photo-1761122827167-159d1d272313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlZnJhbWUlMjBza2V0Y2glMjBkZXNpZ258ZW58MXx8fHwxNzYyOTM0NjA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <div className="mb-8">
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity">
                ← Back to Projects
              </a>
            </div>

            <h1 className="mb-6">FinanceFlow</h1>
            <p className="mb-8 opacity-70">
              A comprehensive financial management application that transforms how users 
              manage their money through intuitive design and smart automation.
            </p>

            {/* Project Meta */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 rounded-xl" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
              <div>
                <h4 className="mb-2">Role</h4>
                <p className="opacity-70">Lead UI/UX Designer</p>
              </div>
              <div>
                <h4 className="mb-2">Timeline</h4>
                <p className="opacity-70">12 weeks (Mar - Jun 2024)</p>
              </div>
              <div>
                <h4 className="mb-2">Tools</h4>
                <p className="opacity-70">Figma, Sketch, Principle</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Brief */}
      <section className="py-16" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-6">Project Brief</h2>
            <p className="opacity-70">
              FinanceFlow was conceptualized to address the growing need for simplified 
              financial management among young professionals. The app aims to provide 
              a unified platform where users can track expenses, set budgets, and gain 
              insights into their spending habits without the complexity of traditional 
              banking apps. The goal was to create an engaging, educational, and 
              empowering experience that makes financial literacy accessible to everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16">
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-6">Problem Statement</h2>
            <div className="p-8 rounded-xl border-l-4" style={{ 
              backgroundColor: 'var(--portfolio-muted)',
              borderColor: 'var(--portfolio-primary)'
            }}>
              <p className="opacity-90">
                "Young professionals struggle to maintain financial health due to fragmented 
                tools, complex interfaces, and lack of actionable insights. They need a 
                simple, intuitive solution that helps them understand where their money 
                goes and make informed financial decisions without feeling overwhelmed."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Possible Solution */}
      <section className="py-16" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-6">Possible Solution</h2>
            <p className="mb-6 opacity-70">
              FinanceFlow addresses these challenges through:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Unified Dashboard',
                  description: 'All accounts and transactions in one clean, visual interface',
                },
                {
                  title: 'Smart Categorization',
                  description: 'AI-powered automatic expense categorization and tracking',
                },
                {
                  title: 'Visual Insights',
                  description: 'Interactive charts and graphs for spending pattern analysis',
                },
                {
                  title: 'Goal Setting',
                  description: 'Personalized budget goals with progress tracking and alerts',
                },
              ].map((solution) => (
                <div key={solution.title} className="p-6 rounded-lg bg-white">
                  <h4 className="mb-2" style={{ color: 'var(--portfolio-primary)' }}>
                    {solution.title}
                  </h4>
                  <p className="opacity-70">{solution.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Design Thinking Process */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4">Design Thinking Process</h2>
              <p className="opacity-70">
                Following the 5 stages of design thinking to create a user-centered solution
              </p>
            </div>

            <div className="space-y-8">
              {designThinkingStages.map((stage, index) => (
                <div
                  key={stage.title}
                  className="p-8 rounded-xl transition-all hover:shadow-lg"
                  style={{ backgroundColor: 'var(--portfolio-muted)' }}
                >
                  <div className="flex items-start gap-6">
                    {/* Icon */}
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: stage.color }}
                    >
                      <stage.icon size={28} color="white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="w-8 h-8 rounded-full flex items-center justify-center"
                          style={{
                            backgroundColor: stage.color,
                            color: 'white',
                            fontSize: 'var(--text-caption)',
                          }}
                        >
                          {index + 1}
                        </span>
                        <h3>{stage.title}</h3>
                      </div>
                      <p className="opacity-70">{stage.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Screens */}
      <section className="py-24" style={{ backgroundColor: 'var(--portfolio-muted)' }}>
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4">Project Screens</h2>
              <p className="opacity-70">
                High-fidelity mockups showcasing key features and user flows
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {projectScreens.map((screen) => (
                <div
                  key={screen.title}
                  className="group overflow-hidden rounded-xl transition-all hover:shadow-2xl bg-white"
                >
                  <div className="overflow-hidden aspect-[4/3]">
                    <ImageWithFallback
                      src={screen.imageUrl}
                      alt={screen.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h4 style={{ color: 'var(--portfolio-primary)' }}>{screen.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-12 text-center">Deliverables</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Figma Prototype */}
              <a
                href="#"
                className="group p-8 rounded-xl transition-all hover:shadow-lg flex flex-col items-center text-center"
                style={{ backgroundColor: 'var(--portfolio-muted)' }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all group-hover:scale-110"
                  style={{ backgroundColor: 'var(--portfolio-primary)' }}
                >
                  <Layers size={28} color="white" />
                </div>
                <h4 className="mb-2">Figma Prototype</h4>
                <p className="opacity-70 mb-4">Interactive prototype with full user flows</p>
                <div className="flex items-center gap-2" style={{ color: 'var(--portfolio-primary)' }}>
                  <span>View Prototype</span>
                  <ExternalLink size={16} />
                </div>
              </a>

              {/* Live Site */}
              <a
                href="#"
                className="group p-8 rounded-xl transition-all hover:shadow-lg flex flex-col items-center text-center"
                style={{ backgroundColor: 'var(--portfolio-muted)' }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all group-hover:scale-110"
                  style={{ backgroundColor: 'var(--portfolio-accent)' }}
                >
                  <ExternalLink size={28} color="white" />
                </div>
                <h4 className="mb-2">Live Demo</h4>
                <p className="opacity-70 mb-4">Experience the working application</p>
                <div className="flex items-center gap-2" style={{ color: 'var(--portfolio-primary)' }}>
                  <span>Visit Site</span>
                  <ExternalLink size={16} />
                </div>
              </a>
            </div>

            {/* Key Results */}
            <div className="mt-16 p-8 rounded-xl" style={{ backgroundColor: 'var(--portfolio-primary)' }}>
              <h3 className="mb-8 text-center text-white">Key Results</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { metric: '85%', label: 'Task Completion' },
                  { metric: '4.8/5', label: 'User Satisfaction' },
                  { metric: '40%', label: 'Time Saved' },
                  { metric: '95%', label: 'Would Recommend' },
                ].map((result) => (
                  <div key={result.label} className="text-center">
                    <h2 className="text-white mb-2">{result.metric}</h2>
                    <p className="text-white/80">{result.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
