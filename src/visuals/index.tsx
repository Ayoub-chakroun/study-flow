import type { ComponentType } from 'react';
import { BellArea } from './BellArea';
import { CoinStack } from './CoinStack';
import { GuessCrowd } from './GuessCrowd';
import { LoopGrid } from './LoopGrid';
import { PaperRace } from './PaperRace';
import { PodiumTeam } from './PodiumTeam';

/**
 * Interactive visuals that lessons can embed with a tag like <visual name="paper-race"></visual>.
 * To add one: write a component in src/visuals/ and list it here under the name lessons will use.
 */
export const visuals: Record<string, ComponentType> = {
  'paper-race': PaperRace,
  'loop-grid': LoopGrid,
  'podium-team': PodiumTeam,
  'guess-crowd': GuessCrowd,
  'coin-stack': CoinStack,
  'bell-area': BellArea,
};
