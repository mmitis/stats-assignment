import { EventNameParser } from './name-parser';
import { SportEventActivity, SportType } from '@/types';

const soccerEvent: SportEventActivity = {
  sport: SportType.Soccer,
  participant1: 'Chelsea',
  participant2: 'Arsenal',
  score: '2:1',
};

const tennisEvent: SportEventActivity = {
  sport: SportType.Tennis,
  participant1: 'Maria Sharapova',
  participant2: 'Serena Williams',
  score: '2:1,7:6,6:3,6:7',
};

describe('EventNameParser', () => {
  it('should join participants with "vs" separator', () => {
    const parser = new EventNameParser('vs');
    expect(parser.getName(soccerEvent)).toBe('Chelsea vs Arsenal');
  });

  it('should join participants with "-" separator', () => {
    const parser = new EventNameParser('-');
    expect(parser.getName(soccerEvent)).toBe('Chelsea - Arsenal');
  });

  it('should work with different participants', () => {
    const parser = new EventNameParser('vs');
    expect(parser.getName(tennisEvent)).toBe('Maria Sharapova vs Serena Williams');
  });

  it('should handle empty separator', () => {
    const parser = new EventNameParser('');
    expect(parser.getName(soccerEvent)).toBe('Chelsea  Arsenal');
  });

  describe('wrong data input', () => {
    const parser = new EventNameParser('vs');

    it('should throw on missing participant1', () => {
      const event = {
        sport: SportType.Soccer,
        participant2: 'Arsenal',
        score: '2:1',
      } as unknown as SportEventActivity;
      expect(() => parser.getName(event)).toThrow();
    });

    it('should throw on missing participant2', () => {
      const event = {
        sport: SportType.Soccer,
        participant1: 'Chelsea',
        score: '2:1',
      } as unknown as SportEventActivity;
      expect(() => parser.getName(event)).toThrow();
    });

    it('should throw on missing both participants', () => {
      const event = {
        sport: SportType.Soccer,
        score: '2:1',
      } as unknown as SportEventActivity;
      expect(() => parser.getName(event)).toThrow();
    });
  });
});
