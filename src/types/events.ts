export enum SportType {
  Soccer = 'soccer',
  Volleyball = 'volleyball',
  Handball = 'handball',
  Basketball = 'basketball',
  Tennis = 'tennis',
}

type ParticipantsBaseSport =
  | SportType.Soccer
  | SportType.Volleyball
  | SportType.Handball
  | SportType.Tennis;

type ScoreArraySport = SportType.Basketball;

type SportEventWithParticipants = {
  sport: SportType;
  participant1: string;
  participant2: string;
};

type StringScoreMatch = SportEventWithParticipants & {
  sport: ParticipantsBaseSport;
  score: string;
};

type ArrayScoreMatch = SportEventWithParticipants & {
  sport: ScoreArraySport;
  score: string[][];
};

export type SportEventActivity = StringScoreMatch | ArrayScoreMatch;
