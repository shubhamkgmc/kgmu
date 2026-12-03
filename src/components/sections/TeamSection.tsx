import { useEffect, useRef, useState } from "react";
import { members, teamGroups } from "../../data";
import { Section } from "../ui/Section";
import { MemberCard } from "../team/MemberCard";

export function TeamSection({
  dialogOpen,
  onDialogOpenChange,
}: {
  dialogOpen: boolean;
  onDialogOpenChange: (open: boolean) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedGroup, setSelectedGroup] = useState("All");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialogOpen && !dialog.open) dialog.showModal();
    if (!dialogOpen && dialog.open) dialog.close();
  }, [dialogOpen]);

  const closeDialog = () => onDialogOpenChange(false);
  const visibleMembers =
    selectedGroup === "All"
      ? members
      : members.filter((member) => member.group === selectedGroup);

  return (
    <Section id="team" title="Our team">
      <div className="team-directory">
        <div>
          <p className="team-directory-label">IT Cell team</p>
          <p className="team-directory-stats">
            <strong>{members.length}</strong> members across <strong>{teamGroups.length}</strong> teams
          </p>
        </div>
        <button
          type="button"
          className="team-directory-button"
          onClick={() => {
            setSelectedGroup("All");
            onDialogOpenChange(true);
          }}
        >
          View team members
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className="team-dialog"
        aria-labelledby="team-dialog-title"
        onClose={closeDialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
      >
        <div className="team-dialog-body">
          <header className="team-dialog-header">
            <div>
              <p className="team-dialog-kicker">IT Cell</p>
              <h2 id="team-dialog-title">Team members</h2>
            </div>
            <button type="button" className="team-dialog-close" onClick={closeDialog} aria-label="Close team members">
              ×
            </button>
          </header>

          <div className="team-filters" aria-label="Filter team members">
            <button
              type="button"
              className={selectedGroup === "All" ? "active" : undefined}
              onClick={() => setSelectedGroup("All")}
            >
              All <span>{members.length}</span>
            </button>
            {teamGroups.map((group) => {
              const count = members.filter((member) => member.group === group.name).length;
              return (
                <button
                  type="button"
                  key={group.name}
                  className={selectedGroup === group.name ? "active" : undefined}
                  onClick={() => setSelectedGroup(group.name)}
                >
                  {group.name} <span>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="team-dialog-results">
            <p className="team-results-label">
              {selectedGroup === "All" ? "All team members" : selectedGroup}
              <span>{visibleMembers.length}</span>
            </p>
            <div className="members team-dialog-members">
              {visibleMembers.map((member) => (
                <MemberCard key={member.name} member={member} />
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </Section>
  );
}
