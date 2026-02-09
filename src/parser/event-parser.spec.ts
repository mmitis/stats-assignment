import { SportEventParser } from './event-parser';
import { EventNameParser, SimpleParser, ExtendedSetParser, SetParser } from '@/parser';
import { SportEventActivity, SportType, ParseConfiguration, ParsingException } from '@/types';

const testConfig: ParseConfiguration = {
  [SportType.Soccer]: {
    name: new EventNameParser('vs'),
    score: new SimpleParser(),
  },
  [SportType.Volleyball]: {
    name: new EventNameParser('vs'),
    score: new ExtendedSetParser(','),
  },
  [SportType.Handball]: {
    name: new EventNameParser('vs'),
    score: new SimpleParser(),
  },
  [SportType.Basketball]: {
    name: new EventNameParser('-'),
    score: new SetParser(','),
  },
  [SportType.Tennis]: {
    name: new EventNameParser('vs'),
    score: new ExtendedSetParser(','),
  },
};

const soccerEvent: SportEventActivity = {
  sport: SportType.Soccer,
  participant1: 'Chelsea',
  participant2: 'Arsenal',
  score: '2:1',
};

const volleyballEvent: SportEventActivity = {
  sport: SportType.Volleyball,
  participant1: 'Germany',
  participant2: 'France',
  score: '3:0,25:23,25:19,25:21',
};

const basketballEvent: SportEventActivity = {
  sport: SportType.Basketball,
  participant1: 'GKS Tychy',
  participant2: 'GKS Katowice',
  score: [
    ['9:7', '2:1'],
    ['5:3', '9:9'],
  ],
};

describe('SportEventParser', () => {
  const parser = new SportEventParser(testConfig);

  describe('parse', () => {
    it('should parse multiple events', () => {
      const result = parser.parse([soccerEvent, volleyballEvent, basketballEvent]);
      expect(result).toEqual([
        { name: 'Chelsea vs Arsenal', score: '2:1' },
        {
          name: 'Germany vs France',
          score: 'Main score: 3:0 (set1 25:23, set2 25:19, set3 25:21)',
        },
        { name: 'GKS Tychy - GKS Katowice', score: '9:7,2:1,5:3,9:9' },
      ]);
    });

    it('should return empty array for empty input', () => {
      expect(parser.parse([])).toEqual([]);
    });

    it('should skip invalid sport and parse valid ones', () => {
      const invalidEvent = {
        sport: 'ski jumping',
      } as unknown as SportEventActivity;
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation();

      const result = parser.parse([soccerEvent, invalidEvent, volleyballEvent]);

      expect(result).toHaveLength(2);
      expect(result[0]).toEqual({ name: 'Chelsea vs Arsenal', score: '2:1' });
      expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('ski jumping'));

      warnSpy.mockRestore();
    });

    it('should skip event with wrong score type', () => {
      const badScoreEvent = {
        sport: SportType.Soccer,
        participant1: 'A',
        participant2: 'B',
        score: [['1:0']],
      } as unknown as SportEventActivity;
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation();

      const result = parser.parse([badScoreEvent, soccerEvent]);

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({ name: 'Chelsea vs Arsenal', score: '2:1' });
      expect(warnSpy).toHaveBeenCalled();

      warnSpy.mockRestore();
    });

    it('should skip event with missing participants', () => {
      const noParticipants = {
        sport: SportType.Soccer,
        score: '2:1',
      } as unknown as SportEventActivity;
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation();

      const result = parser.parse([noParticipants]);

      expect(result).toHaveLength(0);
      expect(warnSpy).toHaveBeenCalled();

      warnSpy.mockRestore();
    });
  });

  describe('parseSingleEvent', () => {
    it('should throw ParsingException for wrong score type', () => {
      const event = {
        sport: SportType.Soccer,
        participant1: 'A',
        participant2: 'B',
        score: 999,
      } as unknown as SportEventActivity;
      expect(() => parser.parseSingleEvent(event)).toThrow(ParsingException);
    });

    it('should throw ParsingException for missing participants', () => {
      const event = {
        sport: SportType.Soccer,
        score: '1:0',
      } as unknown as SportEventActivity;
      expect(() => parser.parseSingleEvent(event)).toThrow(ParsingException);
    });
  });
});
