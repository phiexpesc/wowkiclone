import React, { createContext, useContext, useReducer, type ReactNode } from 'react';
import { 
  type CircuitComponent, 
  type Wire, 
  type Project, 
  type SerialMessage, 
  type SimulationState,
  type SimulationStatus 
} from '@/types';

interface AppState {
  // Project
  currentProject: Project | null;
  isModified: boolean;
  
  // Canvas
  selectedComponent: string | null;
  components: CircuitComponent[];
  wires: Wire[];
  zoom: number;
  canvasOffset: { x: number; y: number };
  
  // Editor
  code: string;
  activeFile: string;
  openFiles: string[];
  
  // Simulation
  simulationState: SimulationState;
  simulationStatus: SimulationStatus;
  serialMessages: SerialMessage[];
  
  // UI
  leftPanelOpen: boolean;
  rightPanelOpen: boolean;
  bottomPanelOpen: boolean;
  activeCategory: string;
}

type Action =
  | { type: 'SET_PROJECT'; payload: Project }
  | { type: 'UPDATE_CODE'; payload: string }
  | { type: 'ADD_COMPONENT'; payload: CircuitComponent }
  | { type: 'REMOVE_COMPONENT'; payload: string }
  | { type: 'UPDATE_COMPONENT'; payload: { id: string; updates: Partial<CircuitComponent> } }
  | { type: 'SELECT_COMPONENT'; payload: string | null }
  | { type: 'ADD_WIRE'; payload: Wire }
  | { type: 'REMOVE_WIRE'; payload: string }
  | { type: 'SET_ZOOM'; payload: number }
  | { type: 'SET_CANVAS_OFFSET'; payload: { x: number; y: number } }
  | { type: 'SET_SIMULATION_STATE'; payload: SimulationState }
  | { type: 'UPDATE_SIMULATION_STATUS'; payload: Partial<SimulationStatus> }
  | { type: 'ADD_SERIAL_MESSAGE'; payload: SerialMessage }
  | { type: 'CLEAR_SERIAL_MESSAGES' }
  | { type: 'TOGGLE_LEFT_PANEL' }
  | { type: 'TOGGLE_RIGHT_PANEL' }
  | { type: 'TOGGLE_BOTTOM_PANEL' }
  | { type: 'SET_ACTIVE_CATEGORY'; payload: string }
  | { type: 'SET_ACTIVE_FILE'; payload: string }
  | { type: 'OPEN_FILE'; payload: string }
  | { type: 'CLOSE_FILE'; payload: string }
  | { type: 'MARK_MODIFIED'; payload: boolean }
  | { type: 'NEW_PROJECT'; payload: { name: string; board: string } }
  | { type: 'RESET_PROJECT' };

const initialState: AppState = {
  currentProject: null,
  isModified: false,
  selectedComponent: null,
  components: [],
  wires: [],
  zoom: 1,
  canvasOffset: { x: 0, y: 0 },
  code: `// Welcome to CircuitCraft!
// This is a simple Arduino blink example

void setup() {
  // Initialize digital pin LED_BUILTIN as an output
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);  // Turn the LED on
  delay(1000);                      // Wait for a second
  digitalWrite(LED_BUILTIN, LOW);   // Turn the LED off
  delay(1000);                      // Wait for a second
}`,
  activeFile: 'sketch.ino',
  openFiles: ['sketch.ino'],
  simulationState: 'stopped',
  simulationStatus: {
    state: 'stopped',
    fps: 0,
    memory: 0,
    uptime: 0,
  },
  serialMessages: [],
  leftPanelOpen: true,
  rightPanelOpen: true,
  bottomPanelOpen: true,
  activeCategory: 'boards',
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_PROJECT':
      return {
        ...state,
        currentProject: action.payload,
        code: action.payload.code,
        components: action.payload.components,
        wires: action.payload.wires,
        isModified: false,
      };
    
    case 'NEW_PROJECT':
      return {
        ...state,
        currentProject: {
          id: Date.now().toString(),
          name: action.payload.name,
          board: action.payload.board,
          code: state.code,
          components: [],
          wires: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        components: [],
        wires: [],
        isModified: false,
      };
    
    case 'UPDATE_CODE':
      return {
        ...state,
        code: action.payload,
        isModified: true,
      };
    
    case 'ADD_COMPONENT':
      return {
        ...state,
        components: [...state.components, action.payload],
        isModified: true,
      };
    
    case 'REMOVE_COMPONENT':
      return {
        ...state,
        components: state.components.filter(c => c.id !== action.payload),
        wires: state.wires.filter(
          w => w.from.componentId !== action.payload && w.to.componentId !== action.payload
        ),
        isModified: true,
        selectedComponent: state.selectedComponent === action.payload ? null : state.selectedComponent,
      };
    
    case 'UPDATE_COMPONENT':
      return {
        ...state,
        components: state.components.map(c =>
          c.id === action.payload.id ? { ...c, ...action.payload.updates } : c
        ),
        isModified: true,
      };
    
    case 'SELECT_COMPONENT':
      return {
        ...state,
        selectedComponent: action.payload,
      };
    
    case 'ADD_WIRE':
      return {
        ...state,
        wires: [...state.wires, action.payload],
        isModified: true,
      };
    
    case 'REMOVE_WIRE':
      return {
        ...state,
        wires: state.wires.filter(w => w.id !== action.payload),
        isModified: true,
      };
    
    case 'SET_ZOOM':
      return {
        ...state,
        zoom: Math.max(0.25, Math.min(4, action.payload)),
      };
    
    case 'SET_CANVAS_OFFSET':
      return {
        ...state,
        canvasOffset: action.payload,
      };
    
    case 'SET_SIMULATION_STATE':
      return {
        ...state,
        simulationState: action.payload,
        simulationStatus: {
          ...state.simulationStatus,
          state: action.payload,
        },
      };
    
    case 'UPDATE_SIMULATION_STATUS':
      return {
        ...state,
        simulationStatus: {
          ...state.simulationStatus,
          ...action.payload,
        },
      };
    
    case 'ADD_SERIAL_MESSAGE':
      return {
        ...state,
        serialMessages: [...state.serialMessages.slice(-499), action.payload],
      };
    
    case 'CLEAR_SERIAL_MESSAGES':
      return {
        ...state,
        serialMessages: [],
      };
    
    case 'TOGGLE_LEFT_PANEL':
      return {
        ...state,
        leftPanelOpen: !state.leftPanelOpen,
      };
    
    case 'TOGGLE_RIGHT_PANEL':
      return {
        ...state,
        rightPanelOpen: !state.rightPanelOpen,
      };
    
    case 'TOGGLE_BOTTOM_PANEL':
      return {
        ...state,
        bottomPanelOpen: !state.bottomPanelOpen,
      };
    
    case 'SET_ACTIVE_CATEGORY':
      return {
        ...state,
        activeCategory: action.payload,
      };
    
    case 'SET_ACTIVE_FILE':
      return {
        ...state,
        activeFile: action.payload,
      };
    
    case 'OPEN_FILE':
      return {
        ...state,
        openFiles: state.openFiles.includes(action.payload)
          ? state.openFiles
          : [...state.openFiles, action.payload],
        activeFile: action.payload,
      };
    
    case 'CLOSE_FILE':
      const newOpenFiles = state.openFiles.filter(f => f !== action.payload);
      return {
        ...state,
        openFiles: newOpenFiles,
        activeFile: state.activeFile === action.payload
          ? newOpenFiles[newOpenFiles.length - 1] || ''
          : state.activeFile,
      };
    
    case 'MARK_MODIFIED':
      return {
        ...state,
        isModified: action.payload,
      };
    
    case 'RESET_PROJECT':
      return initialState;
    
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
