import { SimpleParser } from './simple-parser';
import { SportEventActivity, SportType } from '@/types';

const soccerEvent: SportEventActivity = {
  sport: SportType.Soccer,
  participant1: 'Chelsea',
  participant2: 'Arsenal',
  score: '2:1',
};

const handballEvent: SportEventActivity = {
  sport: SportType.Handball,
  participant1: 'Pogoń Szczeciń',
  participant2: 'Azoty Puławy',
  score: '34:26',
};

describe('SimpleParser', () => {
  const parser = new SimpleParser();

  it('should return score as-is for soccer', () => {
    expect(parser.getScore(soccerEvent)).toBe('2:1');
  });

  it('should return score as-is for handball', () => {
    expect(parser.getScore(handballEvent)).toBe('34:26');
  });

  describe('wrong data input', () => {
    it('should throw on string[][] score', () => {
      const event = {
        sport: SportType.Soccer,
        participant1: 'A',
        participant2: 'B',
        score: [['1:0']],
      } as unknown as SportEventActivity;
      expect(() => parser.getScore(event)).toThrow();
    });

    it('should throw on undefined score', () => {
      const event = {
        sport: SportType.Soccer,
        participant1: 'A',
        participant2: 'B',
      } as unknown as SportEventActivity;
      expect(() => parser.getScore(event)).toThrow();
    });

    it('should throw on numeric score', () => {
      const event = {
        sport: SportType.Soccer,
        participant1: 'A',
        participant2: 'B',
        score: 123,
      } as unknown as SportEventActivity;
      expect(() => parser.getScore(event)).toThrow();
    });
  });
});
