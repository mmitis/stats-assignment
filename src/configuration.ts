import { EventNameParser, SimpleParser, ExtendedSetParser, SetParser } from '@/parser';
import { ParseConfiguration, SportType } from '@/types';

export const nameParsers = {
  vs: new EventNameParser('vs'),
  '-': new EventNameParser('-'),
};

export const scoreParsers = {
  simple: new SimpleParser(),
  set: new SetParser(','),
  'extended-set': new ExtendedSetParser(','),
};

export const parseConfig: ParseConfiguration = {
  [SportType.Soccer]: {
    name: nameParsers['vs'],
    score: scoreParsers['simple'],
  },
  [SportType.Volleyball]: {
    name: nameParsers['vs'],
    score: scoreParsers['extended-set'],
  },
  [SportType.Handball]: {
    name: nameParsers['vs'],
    score: scoreParsers['simple'],
  },
  [SportType.Basketball]: {
    name: nameParsers['-'],
    score: scoreParsers['set'],
  },
  [SportType.Tennis]: {
    name: nameParsers['vs'],
    score: scoreParsers['extended-set'],
  },
} as const;
