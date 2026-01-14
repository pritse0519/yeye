export enum AppStage {
  INTRO = 'INTRO',
  GAME = 'GAME',
  SUCCESS = 'SUCCESS',
  PASSPORT = 'PASSPORT'
}

export enum ObstacleType {
  INTERNAL = 'INTERNAL', // Self doubt
  EXTERNAL = 'EXTERNAL'  // Gossip
}

export interface Obstacle {
  id: number;
  type: ObstacleType;
  x: number;
  width: number;
  height: number;
  label: string;
}

export interface PlayerStats {
  score: number;
  idName: string;
}