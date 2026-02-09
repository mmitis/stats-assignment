import { NameParser, SportEventActivity, ParsingException } from '@/types';

export class EventNameParser implements NameParser {
  constructor(private readonly separator: string) {}

  getName(event: SportEventActivity): string {
    if (typeof event.participant1 !== 'string' || typeof event.participant2 !== 'string') {
      throw new ParsingException(event.sport, 'missing participants');
    }
    return [event.participant1, this.separator, event.participant2].join(' ');
  }
}
