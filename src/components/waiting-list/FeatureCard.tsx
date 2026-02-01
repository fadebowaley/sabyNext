'use client';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  backgroundColor: string;
  textColor: string;
  borderColor: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
  backgroundColor,
  textColor,
  borderColor
}: FeatureCardProps) {
  const hasBorder = borderColor !== 'transparent';

  return (
    <div className="flip-card-container h-80">
      <div className="flip-card-inner">
        {/* Front of Card */}
        <div
          className="flip-card-front rounded-2xl p-8 flex flex-col items-center justify-center"
          style={{
            backgroundColor,
            color: textColor,
            border: hasBorder ? `2px solid ${borderColor}` : 'none'
          }}
        >
          {/* Icon - Large */}
          <div className="mb-6">
            {icon}
          </div>

          {/* Title - Large and Bold, Centered */}
          <h3 className="title-russo-h3 text-2xl md:text-3xl font-bold text-center leading-tight">
            {title}
          </h3>
        </div>

        {/* Back of Card */}
        <div
          className="flip-card-back rounded-2xl p-8 flex items-center justify-center"
          style={{
            backgroundColor,
            color: textColor,
            border: hasBorder ? `2px solid ${borderColor}` : 'none'
          }}
        >
          {/* Description - Large Text, Centered */}
          <p className="text-base md:text-lg leading-relaxed text-center">
            {description}
          </p>
        </div>
      </div>

      <style jsx>{`
        .flip-card-container {
          perspective: 1000px;
          cursor: pointer;
        }

        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform 0.7s;
          transform-style: preserve-3d;
        }

        .flip-card-container:hover .flip-card-inner {
          transform: rotateY(180deg);
        }

        .flip-card-front,
        .flip-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        .flip-card-back {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
