import { LEO_CLUBS } from "../../../data/partners";

export default function LeoClubList() {
  return (
    <div>
      <h3 className="text-xl font-bold mb-6">Leo Clubs</h3>

      <ul className="space-y-3">
        {LEO_CLUBS.map((club, i) => (
          <li key={i} className="flex items-center gap-3 text-sm">
            <span className="w-6 h-6 bg-gray-300 rounded-full" />
            {club}
          </li>
        ))}
      </ul>
    </div>
  );
}
