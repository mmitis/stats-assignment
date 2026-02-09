export class ParsingException extends Error {
  constructor(sport: string, reason: string) {
    super(`Parsing error [${sport}]: ${reason}`);
    this.name = 'ParsingException';
  }
}
