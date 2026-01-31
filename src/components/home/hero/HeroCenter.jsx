export default function HeroCenter() {
  const actionButtonClass = `
    flex-1 flex flex-col items-center justify-center text-center
    bg-surface-base border border-border-soft
    rounded-xl p-6
    shadow-sm hover:shadow-md hover:border-brand-primary/30
    transition-all duration-300 group cursor-pointer
  `;

  return (
    <div className="space-y-10">
      {/* Welcome Block */}
      <div className="bg-surface-base p-8 rounded-2xl border border-border-soft shadow-sm">
        <h1 className="text-3xl font-light text-text-primary mb-3">
          Welcome to the{" "}
          <span className="font-extrabold text-brand-primary">Lion Portal</span>
        </h1>
        <p className="text-text-secondary leading-relaxed max-w-2xl">
          We have unified MyLion, MyLCI, and Insights into one cohesive
          experience. Manage your service, members, and reports all in one
          place.
        </p>
      </div>

      {/* Action Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button className={actionButtonClass}>
          <div className="w-10 h-10 bg-brand-primary/5 rounded-full flex items-center justify-center mb-3 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
            ?
          </div>
          <span className="text-sm font-bold text-text-primary group-hover:text-brand-primary">
            FAQ
          </span>
        </button>

        <button className={actionButtonClass}>
          <div className="w-10 h-10 bg-brand-primary/5 rounded-full flex items-center justify-center mb-3 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
            ▶
          </div>
          <span className="text-sm font-bold text-text-primary group-hover:text-brand-primary">
            Training
          </span>
        </button>

        <button className={actionButtonClass}>
          <div className="w-10 h-10 bg-brand-primary/5 rounded-full flex items-center justify-center mb-3 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
            ↓
          </div>
          <span className="text-sm font-bold text-text-primary group-hover:text-brand-primary">
            Resources
          </span>
        </button>
      </div>

      {/* Announcement Card */}
      <div className="bg-gradient-to-r from-brand-primary to-brand-primaryHover rounded-2xl p-1 shadow-lg text-white">
        <div className="bg-brand-primary rounded-xl p-6 h-full">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-0.5 rounded bg-brand-accent text-brand-primary text-[10px] font-bold uppercase tracking-wider">
              New
            </span>
            <h2 className="text-lg font-bold">Announcements</h2>
          </div>
          <p className="text-white/90 text-sm leading-relaxed">
            Delegate assignment for voting at the 2026 International Convention
            is available between January 1 and July 1, 2026. Please check your
            club dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}
