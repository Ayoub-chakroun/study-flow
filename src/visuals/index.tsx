import type { ComponentType } from 'react';
import { BellArea } from './BellArea';
import { CoinStack } from './CoinStack';
import { GroupCount } from './GroupCount';
import { GuessCrowd } from './GuessCrowd';
import { JoinMatch } from './JoinMatch';
import { LoopGrid } from './LoopGrid';
import { LpRegion } from './LpRegion';
import { DijkstraSteps } from './DijkstraSteps';
import { PaperRace } from './PaperRace';
import { PodiumTeam } from './PodiumTeam';
import { RowFilter } from './RowFilter';
import { SubnetCalc } from './SubnetCalc';
import { SortSteps } from './SortSteps';
import { BoundaryTester } from './BoundaryTester';
import { Ll1Stepper } from './Ll1Stepper';
import { AStarSteps } from './AStarSteps';
import { MinimaxTree } from './MinimaxTree';
import { KMeansSteps } from './KMeansSteps';
import { DfaRunner } from './DfaRunner';
import { LoanTable } from './LoanTable';
import { LcgSteps } from './LcgSteps';
import { MonteCarloPi } from './MonteCarloPi';
import { GitAreas } from './GitAreas';
import { PrecisionRecall } from './PrecisionRecall';
import { TfIdf } from './TfIdf';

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
  'row-filter': RowFilter,
  'subnet-calc': SubnetCalc,
  'lcg-steps': LcgSteps,
  'loan-table': LoanTable,
  'dfa-runner': DfaRunner,
  'sort-steps': SortSteps,
  'boundary-tester': BoundaryTester,
  'll1-stepper': Ll1Stepper,
  'astar-steps': AStarSteps,
  'minimax-tree': MinimaxTree,
  'kmeans-steps': KMeansSteps,
  'git-areas': GitAreas,
  'precision-recall': PrecisionRecall,
  'tf-idf': TfIdf,
  'monte-carlo-pi': MonteCarloPi,
  'group-count': GroupCount,
  'join-match': JoinMatch,
  'lp-region': LpRegion,
  'dijkstra-steps': DijkstraSteps,
};
