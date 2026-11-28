import { PhasePlaceholder } from '@/components/PhasePlaceholder';

export function CreateMatchPage() {
  return (
    <PhasePlaceholder
      title="Create a Match"
      phase="Phase 5"
      description="Dynamic match creation adapts to the selected game — requesting a predefined Changanassery meeting location for physical games or language & room details for online games."
      plannedCapabilities={[
        'Prefill preferences from player profile',
        'Reserve positions for unregistered friends (guests)',
        'Choose Open, Approval-based, or Private joining',
        'Atomic capacity enforcement via PostgreSQL',
      ]}
    />
  );
}

export function MatchDetailsPage() {
  return (
    <PhasePlaceholder
      title="Match Details"
      phase="Phase 5"
      description="View match schedule, meeting location or online mode, confirmed participants, reserved guest slots, invitations, and match group chat."
      plannedCapabilities={[
        'Accept/decline invitations & join requests',
        'Organizer-only private gaming lobby credentials',
        'Waiting list & replacement workflow (Phase 8)',
        'Automatic match group chat access for confirmed players',
      ]}
    />
  );
}

export function MyMatchesPage() {
  return (
    <PhasePlaceholder
      title="My Matches"
      phase="Phase 5"
      description="Track matches you created, upcoming confirmed matches, pending invitations and join requests, completed matches, and cancelled or automatically ended matches."
      plannedCapabilities={[
        'Organizer controls to complete or cancel matches',
        'Pending invitation accept/decline actions',
        'Automatic expiration after scheduled duration',
        'Full match history tabs',
      ]}
    />
  );
}
