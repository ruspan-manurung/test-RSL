export default function PillarSummary({ pillar, onOpen }) {
  return (
    <div className="max-w-lg text-center space-y-6">
      <div className="inline-block p-4 rounded-full bg-brand-primary/5 text-brand-primary mb-2">
        {/* Placeholder Icon based on Title could go here */}
        <div className="h-8 w-8 rounded-full border-2 border-brand-primary/20 flex items-center justify-center font-bold">
          {pillar.title.charAt(0)}
        </div>
      </div>

      <div>
        <span className="text-brand-accent font-bold tracking-[0.2em] text-[10px] uppercase block mb-3">
          Global Service Cause
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-brand-primary tracking-tight">
          {pillar.heading}
        </h2>
      </div>

      <p className="text-text-secondary text-lg leading-relaxed">
        {pillar.description}
      </p>

      <div className="pt-4">
        <button
          onClick={onOpen}
          className="
            inline-flex items-center gap-2
            px-8 py-3
            text-sm font-bold tracking-wide
            bg-brand-primary text-text-inverted
            rounded-full
            hover:bg-brand-primaryHover hover:shadow-lg hover:shadow-brand-primary/30
            hover:-translate-y-0.5
            transition-all duration-300
          "
        >
          View Impact Data <span>→</span>
        </button>
      </div>
    </div>
  );
}
