import {
  EventParser,
  ParseConfiguration,
  SportEventActivity,
  SportScore,
  SportType,
  ParsingException,
} from '@/types';

export class SportEventParser implements EventParser {
  constructor(private readonly parseConfig: ParseConfiguration) {}

  parse(events: SportEventActivity[]): SportScore[] {
    return events
      .map((event) => {
        if (!this.isKnownSport(event.sport)) {
          console.warn(`Parsing error [${event.sport}]: unknown sport`);
          return null;
        }
        try {
          return this.parseSingleEvent(event);
        } catch (error) {
          if (error instanceof ParsingException) {
            console.warn(error.message);
            return null;
          }
          throw error;
        }
      })
      .filter((result) => result !== null);
  }

  parseSingleEvent(event: SportEventActivity): SportScore {
    const sportConfig = this.parseConfig[event.sport];
    const name = sportConfig.name.getName(event);
    const score = sportConfig.score.getScore(event);
    return { name, score };
  }

  private isKnownSport(sport: string): sport is SportType {
    return sport in this.parseConfig;
  }
}
