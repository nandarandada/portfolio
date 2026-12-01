import { CollaborationsReel } from '../../components/compositions/CollaborationsReel';
import { collaborations } from '../../content/collaborations';
import { previousCollaborations } from '../../content/home';

/** Home's last section: every client as a card in a slow, endless row on the ink (no grid). */
export function PreviousCollaborations() {
  return <CollaborationsReel heading={previousCollaborations.heading} headingId="collaborations-heading" items={collaborations} />;
}
