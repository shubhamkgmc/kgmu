import { navLinks, org } from "../../data";

export function Header({ onTeamClick }: { onTeamClick: () => void }) {
  return (
    <header className="top">
      <div className="brand">
        <strong>{org.unit}</strong>
        <span>{org.university}</span>
      </div>
      <nav>
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={l.href === "#team" ? onTeamClick : undefined}
          >
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
