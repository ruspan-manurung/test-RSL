export default function HeroRight() {
  return (
    <div className="space-y-6">
      {/* High Visibility Donate Button */}
      <button className="w-full bg-brand-accent text-brand-primary py-4 rounded-xl font-black uppercase tracking-wider shadow-lg hover:bg-[#ffe54c] hover:-translate-y-1 transition-all duration-200">
        Donate Now
      </button>

      {/* Quick Links Card */}
      <div className="bg-surface-base border border-border-soft rounded-xl p-5 shadow-sm">
        <h3 className="font-bold text-brand-primary text-sm uppercase tracking-wide mb-4 pb-2 border-b border-border-soft">
          Quick Links
        </h3>
        <ul className="space-y-3 text-sm font-medium text-text-secondary">
          {[
            "Lions Clubs International Convention",
            "Global Action Team",
            "Melvin Jones Fellowship",
            "Lions Quest",
          ].map((link) => (
            <li
              key={link}
              className="hover:text-brand-primary hover:translate-x-1 transition-all cursor-pointer flex items-center gap-2"
            >
              <span className="w-1 h-1 bg-brand-accent rounded-full"></span>
              {link}
            </li>
          ))}
        </ul>
      </div>

      {/* Support Card */}
      <div className="bg-surface-base border border-border-soft rounded-xl p-5 shadow-sm">
        <h3 className="font-bold text-brand-primary text-sm uppercase tracking-wide mb-4 pb-2 border-b border-border-soft">
          Support
        </h3>
        <div className="text-sm space-y-3 text-text-secondary mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg text-brand-primary">
              ✉
            </div>
            <div className="truncate">lionssupport@lionsclubs.org</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg text-brand-primary">
              📞
            </div>
            <div>(+001) 630-468-6900</div>
          </div>
        </div>

        <button className="w-full border border-brand-primary text-brand-primary py-2.5 rounded-lg font-bold text-sm hover:bg-brand-primary hover:text-white transition-colors">
          Go to Help Center
        </button>
      </div>
    </div>
  );
}
