import { ScoreParser, SportEventActivity, ParsingException } from '@/types';

export class SimpleParser implements ScoreParser {
  getScore(event: SportEventActivity): string {
    if (typeof event.score !== 'string') {
      throw new ParsingException(event.sport, 'expected string score');
    }
    return event.score;
  }
}
