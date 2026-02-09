import { ScoreParser, SportEventActivity, ParsingException } from '@/types';

export class ExtendedSetParser implements ScoreParser {
  constructor(private readonly setDelimiter: string) {}

  getScore(event: SportEventActivity): string {
    if (typeof event.score !== 'string') {
      throw new ParsingException(event.sport, 'expected string score');
    }
    const parts = event.score.split(this.setDelimiter);
    if (parts.length < 2) {
      throw new ParsingException(event.sport, 'expected main score and at least one set');
    }
    const mainScore = parts[0];
    const sets = parts
      .slice(1)
      .map((set, i) => `set${i + 1} ${set}`)
      .join(', ');
    return `Main score: ${mainScore} (${sets})`;
  }
}
