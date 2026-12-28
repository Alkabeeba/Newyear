import Entrance from './Entrance/Entrance';
import Forest from './Forest/Forest';
import Village from './Village/Village';
import WishingTree from './WishingTree/WishingTree';
import Gathering from './Gathering/Gathering';
import Celebration from './Celebration/Celebration';
import Finale from './Finale/Finale';

/**
 * Registry mapping scene IDs (from src/utils/constants.js) to scene components.
 * Each scene can be built independently inside its own folder.
 */
export const SCENE_COMPONENTS = {
  entrance: Entrance,
  forest: Forest,
  village: Village,
  'wishing-tree': WishingTree,
  gathering: Gathering,
  celebration: Celebration,
  finale: Finale,
};
