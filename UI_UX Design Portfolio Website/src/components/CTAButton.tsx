interface CTAButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function CTAButton({ children, onClick, variant = 'primary', className = '' }: CTAButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <button
      onClick={onClick}
      className={`px-8 py-4 rounded-lg transition-all hover:scale-105 hover:shadow-lg ${className}`}
      style={{
        backgroundColor: isPrimary ? 'var(--portfolio-primary)' : 'transparent',
        color: isPrimary ? 'white' : 'var(--portfolio-primary)',
        border: isPrimary ? 'none' : '2px solid var(--portfolio-primary)',
      }}
    >
      {children}
    </button>
  );
}
