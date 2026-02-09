import { SportEventActivity } from '@/types';
import matches from '@/data/mock.json';
import { parseConfig } from '@/configuration';
import { SportEventParser } from '@/parser';

const parser = new SportEventParser(parseConfig);

export const parseResults = () => {
  const matchesParsed = parser.parse(matches as SportEventActivity[]);
  return matchesParsed;
};

console.log(JSON.stringify(parseResults(), null, 2));
