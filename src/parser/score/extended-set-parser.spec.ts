import { ExtendedSetParser } from './extended-set-parser';
import { SportEventActivity, SportType } from '@/types';

const volleyballEvent: SportEventActivity = {
  sport: SportType.Volleyball,
  participant1: 'Germany',
  participant2: 'France',
  score: '3:0,25:23,25:19,25:21',
};

const tennisEvent: SportEventActivity = {
  sport: SportType.Tennis,
  participant1: 'Maria Sharapova',
  participant2: 'Serena Williams',
  score: '2:1,7:6,6:3,6:7',
};

describe('ExtendedSetParser', () => {
  const parser = new ExtendedSetParser(',');

  it('should format volleyball score with main score and sets', () => {
    expect(parser.getScore(volleyballEvent)).toBe(
      'Main score: 3:0 (set1 25:23, set2 25:19, set3 25:21)',
    );
  });

  it('should format tennis score with main score and sets', () => {
    expect(parser.getScore(tennisEvent)).toBe('Main score: 2:1 (set1 7:6, set2 6:3, set3 6:7)');
  });

  it('should throw on score with no sets', () => {
    const event: SportEventActivity = {
      sport: SportType.Soccer,
      participant1: 'A',
      participant2: 'B',
      score: '1:0',
    };
    expect(() => parser.getScore(event)).toThrow();
  });

  it('should use custom delimiter', () => {
    const pipeParser = new ExtendedSetParser('|');
    const event: SportEventActivity = {
      sport: SportType.Volleyball,
      participant1: 'A',
      participant2: 'B',
      score: '3:0|25:23|25:19|25:21',
    };
    expect(pipeParser.getScore(event)).toBe('Main score: 3:0 (set1 25:23, set2 25:19, set3 25:21)');
  });

  describe('wrong data input', () => {
    it('should throw on string[][] score', () => {
      const event = {
        sport: SportType.Volleyball,
        participant1: 'A',
        participant2: 'B',
        score: [['25:23']],
      } as unknown as SportEventActivity;
      expect(() => parser.getScore(event)).toThrow();
    });

    it('should throw on undefined score', () => {
      const event = {
        sport: SportType.Volleyball,
        participant1: 'A',
        participant2: 'B',
      } as unknown as SportEventActivity;
      expect(() => parser.getScore(event)).toThrow();
    });

    it('should throw on numeric score', () => {
      const event = {
        sport: SportType.Volleyball,
        participant1: 'A',
        participant2: 'B',
        score: 42,
      } as unknown as SportEventActivity;
      expect(() => parser.getScore(event)).toThrow();
    });
  });
});
