import { ScoreParser, SportEventActivity, ParsingException } from '@/types';

export class SetParser implements ScoreParser {
  constructor(private readonly setDelimiter: string) {}

  getScore(event: SportEventActivity): string {
    if (!Array.isArray(event.score)) {
      throw new ParsingException(event.sport, 'expected array score');
    }
    const flat = event.score.flat();
    if (!flat.every((item) => typeof item === 'string')) {
      throw new ParsingException(event.sport, 'expected string[][] score');
    }
    return flat.join(this.setDelimiter);
  }
}
