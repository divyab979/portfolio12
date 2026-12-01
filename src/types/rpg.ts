export type Direction = 'up' | 'down' | 'left' | 'right';

export interface Position {
  x: number;
  y: number;
}

export interface PlayerState {
  position: Position;
  direction: Direction;
  isMoving: boolean;
}

export interface InteractableObject {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  targetMode?: 'desktop' | 'videogame' | 'paper';
  appTarget?: string;
  description: string;
  icon: string;
}
