import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  onClick: () => void;
}

export function ProjectCard({ title, description, tags, imageUrl, onClick }: ProjectCardProps) {
  return (
    <div
      className="group cursor-pointer overflow-hidden rounded-xl transition-all hover:shadow-2xl"
      onClick={onClick}
      style={{ backgroundColor: 'var(--portfolio-muted)' }}
    >
      {/* Image */}
      <div className="overflow-hidden aspect-[16/10]">
        <ImageWithFallback
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="mb-3">{title}</h3>
            <p className="opacity-70 mb-4">{description}</p>
            
            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: 'var(--portfolio-primary)',
                    color: 'white',
                    fontSize: 'var(--text-caption)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all group-hover:scale-110"
            style={{ backgroundColor: 'var(--portfolio-primary)' }}
          >
            <ArrowRight size={20} color="white" />
          </div>
        </div>
      </div>
    </div>
  );
}
