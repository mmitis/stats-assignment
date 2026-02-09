import { NameParser, ScoreParser } from './interfaces';
import { SportType } from './events';

type ParseSportConfiguration = {
  name: NameParser;
  score: ScoreParser;
};

export type ParseConfiguration = Record<SportType, ParseSportConfiguration>;
