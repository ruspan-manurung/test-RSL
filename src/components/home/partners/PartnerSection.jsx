import PartnerCarousel from "./PartnerCarousel";
import LeoClubList from "./LeoClubList";

export default function PartnerSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* LEFT COLUMN */}
        <div className="md:col-span-2">
          <PartnerCarousel />
        </div>

        {/* RIGHT COLUMN */}
        <aside>
          <LeoClubList />
        </aside>
      </div>
    </section>
  );
}
