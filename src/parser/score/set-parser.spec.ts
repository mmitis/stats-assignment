import { SetParser } from './set-parser';
import { SportEventActivity, SportType } from '@/types';

const basketballEvent: SportEventActivity = {
  sport: SportType.Basketball,
  participant1: 'GKS Tychy',
  participant2: 'GKS Katowice',
  score: [
    ['9:7', '2:1'],
    ['5:3', '9:9'],
  ],
};

describe('SetParser', () => {
  const parser = new SetParser(',');

  it('should flatten and join basketball score with comma', () => {
    expect(parser.getScore(basketballEvent)).toBe('9:7,2:1,5:3,9:9');
  });

  it('should use custom delimiter', () => {
    const pipeParser = new SetParser('|');
    expect(pipeParser.getScore(basketballEvent)).toBe('9:7|2:1|5:3|9:9');
  });

  it('should handle single-element arrays', () => {
    const event: SportEventActivity = {
      sport: SportType.Basketball,
      participant1: 'A',
      participant2: 'B',
      score: [['3:2']],
    };
    expect(parser.getScore(event)).toBe('3:2');
  });

  describe('wrong data input', () => {
    it('should throw on string score', () => {
      const event = {
        sport: SportType.Basketball,
        participant1: 'A',
        participant2: 'B',
        score: '9:7,2:1',
      } as unknown as SportEventActivity;
      expect(() => parser.getScore(event)).toThrow();
    });

    it('should throw on undefined score', () => {
      const event = {
        sport: SportType.Basketball,
        participant1: 'A',
        participant2: 'B',
      } as unknown as SportEventActivity;
      expect(() => parser.getScore(event)).toThrow();
    });

    it('should throw on numeric score', () => {
      const event = {
        sport: SportType.Basketball,
        participant1: 'A',
        participant2: 'B',
        score: 99,
      } as unknown as SportEventActivity;
      expect(() => parser.getScore(event)).toThrow();
    });

    it('should throw on array with non-string inner elements', () => {
      const event = {
        sport: SportType.Basketball,
        participant1: 'A',
        participant2: 'B',
        score: [[1, 2], [3]],
      } as unknown as SportEventActivity;
      expect(() => parser.getScore(event)).toThrow();
    });
  });
});
