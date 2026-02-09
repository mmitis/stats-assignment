import { SportEventActivity } from './events';
import { SportScore } from './output';

export interface ScoreParser {
  getScore(event: SportEventActivity): string;
}

export interface NameParser {
  getName(sport: SportEventActivity): string;
}

export interface EventParser {
  parse(events: SportEventActivity[]): SportScore[];
}
