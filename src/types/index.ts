// Component Types
export interface ComponentType {
  id: string;
  name: string;
  category: ComponentCategory;
  icon: string;
  width: number;
  height: number;
  pins: PinDefinition[];
  properties?: Record<string, any>;
}

export type ComponentCategory = 
  | 'boards' 
  | 'inputs' 
  | 'outputs' 
  | 'displays' 
  | 'sensors' 
  | 'power' 
  | 'passive';

export interface PinDefinition {
  id: string;
  name: string;
  type: 'digital' | 'analog' | 'power' | 'ground' | 'pwm' | 'i2c' | 'spi';
  x: number;
  y: number;
  direction: 'input' | 'output' | 'bidirectional';
}

export interface CircuitComponent {
  id: string;
  type: string;
  x: number;
  y: number;
  rotation: 0 | 90 | 180 | 270;
  properties: Record<string, any>;
  pinStates: Record<string, PinState>;
}

export interface PinState {
  value: number;
  mode: 'input' | 'output';
  pwm?: number;
}

export interface Wire {
  id: string;
  from: { componentId: string; pinId: string };
  to: { componentId: string; pinId: string };
  color: string;
}

export interface Project {
  id: string;
  name: string;
  board: string;
  code: string;
  components: CircuitComponent[];
  wires: Wire[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SerialMessage {
  id: string;
  type: 'sent' | 'received';
  content: string;
  timestamp: Date;
}

export type SimulationState = 'stopped' | 'running' | 'paused';

export interface SimulationStatus {
  state: SimulationState;
  fps: number;
  memory: number;
  uptime: number;
}

export interface ExampleProject {
  id: string;
  name: string;
  description: string;
  board: string;
  code: string;
  thumbnail?: string;
}
