import type { Screen } from "@/lib/types";
import { CalendarIcon, HomeIcon, PulseIcon, UsersIcon } from "./Icons";

const items: { screen: Screen; label: string; Icon: typeof HomeIcon }[] = [
  { screen: "beranda", label: "Beranda", Icon: HomeIcon },
  { screen: "kalender", label: "Kalender", Icon: CalendarIcon },
  { screen: "kesehatan", label: "Kesehatan", Icon: PulseIcon },
  { screen: "keluarga", label: "Keluarga", Icon: UsersIcon },
];

export default function BottomNav({ active, go }: { active: Screen; go: (s: Screen) => void }) {
  return (
    <nav className="bottom-nav" aria-label="Navigasi utama">
      {items.map(({ screen, label, Icon }) => {
        const isActive = active === screen;
        return (
          <button
            key={screen}
            className={`nav-item${isActive ? " active" : ""}`}
            aria-current={isActive ? "page" : undefined}
            onClick={() => go(screen)}
          >
            <Icon strokeWidth={isActive ? 2 : 1.8} />
            {label}
          </button>
        );
      })}
    </nav>
  );
}
