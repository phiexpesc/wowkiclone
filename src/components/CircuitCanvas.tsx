import { useRef, useState, useCallback, useEffect } from 'react';
import { useApp } from '@/store';
import { componentLibrary } from '@/data/components';
import type { CircuitComponent } from '@/types';
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize, 
  Grid3X3,
  Trash2,
  RotateCw,
  MousePointer2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Component renderers
function ArduinoUno({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      {/* Board body */}
      <rect 
        x="0" y="0" width="260" height="180" 
        rx="8" 
        fill="#008184" 
        stroke={isSelected ? "#3b82f6" : "#006366"}
        strokeWidth={isSelected ? 3 : 2}
      />
      {/* USB port */}
      <rect x="100" y="-10" width="60" height="20" rx="4" fill="#cbd5e1" />
      {/* Power jack */}
      <circle cx="20" cy="90" r="15" fill="#1e293b" />
      {/* Reset button */}
      <rect x="200" y="20" width="30" height="15" rx="2" fill="#94a3b8" />
      {/* Pin headers */}
      <rect x="130" y="5" width="200" height="10" fill="#1e293b" />
      <rect x="130" y="165" width="200" height="10" fill="#1e293b" />
      {/* Labels */}
      <text x="130" y="100" fill="white" fontSize="14" fontWeight="bold">Arduino Uno</text>
      {/* Built-in LED */}
      <circle 
        cx="245" cy="90" r="6" 
        fill={component.pinStates['D13']?.value ? "#ef4444" : "#7f1d1d"}
        className={component.pinStates['D13']?.value ? "led-glow" : ""}
      />
      {/* Pins */}
      {componentLibrary.find(c => c.id === 'arduino-uno')?.pins.map((pin) => (
        <circle
          key={pin.id}
          cx={pin.x - 130}
          cy={pin.y > 90 ? 175 : 10}
          r="4"
          fill={pin.type === 'power' ? '#ef4444' : pin.type === 'ground' ? '#1e293b' : '#f1f5f9'}
          stroke="#475569"
          strokeWidth="1"
        />
      ))}
    </g>
  );
}

function ArduinoNano({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      <rect 
        x="0" y="0" width="180" height="90" 
        rx="4" 
        fill="#008184" 
        stroke={isSelected ? "#3b82f6" : "#006366"}
        strokeWidth={isSelected ? 3 : 2}
      />
      <rect x="80" y="-5" width="20" height="10" rx="2" fill="#cbd5e1" />
      <text x="90" y="55" fill="white" fontSize="10" textAnchor="middle" fontWeight="bold">Nano</text>
    </g>
  );
}

function ESP32({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      <rect 
        x="0" y="0" width="280" height="130" 
        rx="4" 
        fill="#1e293b" 
        stroke={isSelected ? "#3b82f6" : "#334155"}
        strokeWidth={isSelected ? 3 : 2}
      />
      {/* USB-C */}
      <rect x="130" y="-8" width="20" height="16" rx="2" fill="#cbd5e1" />
      {/* Antenna */}
      <path d="M260 20 Q270 30 260 40" stroke="#64748b" strokeWidth="2" fill="none" />
      <text x="140" y="75" fill="#06b6d4" fontSize="12" textAnchor="middle" fontWeight="bold">ESP32</text>
      {/* Built-in LED */}
      <circle 
        cx="20" cy="65" r="5" 
        fill={component.pinStates['D2']?.value ? "#3b82f6" : "#1e3a5f"}
        className={component.pinStates['D2']?.value ? "led-glow" : ""}
      />
    </g>
  );
}

function LED({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  const color = component.properties.color || '#ef4444';
  const isOn = component.pinStates['ANODE']?.value && 
               component.properties.isOn;
  
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      {/* LED body */}
      <circle 
        cx="15" cy="15" r="12" 
        fill={isOn ? color : '#374151'}
        stroke={isSelected ? "#3b82f6" : "#4b5563"}
        strokeWidth={isSelected ? 3 : 2}
        className={isOn ? "led-glow" : ""}
        style={{ filter: isOn ? `drop-shadow(0 0 10px ${color})` : 'none' }}
      />
      {/* Flat side */}
      <rect x="3" y="10" width="4" height="10" fill="#374151" />
      {/* Pins */}
      <line x1="5" y1="15" x2="-5" y2="15" stroke="#9ca3af" strokeWidth="3" />
      <line x1="25" y1="15" x2="35" y2="15" stroke="#9ca3af" strokeWidth="3" />
    </g>
  );
}

function RGBLED({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  const r = component.properties.r || 0;
  const g = component.properties.g || 0;
  const b = component.properties.b || 0;
  const color = `rgb(${r}, ${g}, ${b})`;
  const isOn = r > 0 || g > 0 || b > 0;
  
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      <circle 
        cx="20" cy="20" r="15" 
        fill={isOn ? color : '#374151'}
        stroke={isSelected ? "#3b82f6" : "#4b5563"}
        strokeWidth={isSelected ? 3 : 2}
        style={{ filter: isOn ? `drop-shadow(0 0 12px ${color})` : 'none' }}
      />
      <line x1="5" y1="20" x2="-5" y2="20" stroke="#9ca3af" strokeWidth="2" />
      <line x1="15" y1="20" x2="5" y2="20" stroke="#9ca3af" strokeWidth="2" />
      <line x1="25" y1="20" x2="35" y2="20" stroke="#9ca3af" strokeWidth="2" />
      <line x1="35" y1="20" x2="45" y2="20" stroke="#9ca3af" strokeWidth="2" />
    </g>
  );
}

function PushButton({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  const isPressed = component.properties.isPressed;
  
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      {/* Button base */}
      <rect 
        x="0" y="0" width="40" height="40" 
        rx="4" 
        fill="#374151" 
        stroke={isSelected ? "#3b82f6" : "#4b5563"}
        strokeWidth={isSelected ? 3 : 2}
      />
      {/* Button cap */}
      <circle 
        cx="20" cy="20" r="14" 
        fill={isPressed ? "#ef4444" : "#6b7280"}
        className="transition-all"
        style={{ transform: isPressed ? 'scale(0.95)' : 'scale(1)' }}
      />
      {/* Pins */}
      <line x1="5" y1="20" x2="-5" y2="20" stroke="#9ca3af" strokeWidth="3" />
      <line x1="35" y1="20" x2="45" y2="20" stroke="#9ca3af" strokeWidth="3" />
    </g>
  );
}

function Potentiometer({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  const value = component.properties.value || 512;
  const angle = (value / 1023) * 270 - 135;
  
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      <circle 
        cx="30" cy="30" r="25" 
        fill="#1f2937" 
        stroke={isSelected ? "#3b82f6" : "#4b5563"}
        strokeWidth={isSelected ? 3 : 2}
      />
      {/* Dial */}
      <line 
        x1="30" y1="30" 
        x2={30 + 18 * Math.cos((angle * Math.PI) / 180)} 
        y2={30 + 18 * Math.sin((angle * Math.PI) / 180)}
        stroke="#fbbf24" 
        strokeWidth="3" 
        strokeLinecap="round"
      />
      {/* Pins */}
      <line x1="10" y1="5" x2="10" y2="-5" stroke="#9ca3af" strokeWidth="2" />
      <line x1="30" y1="5" x2="30" y2="-5" stroke="#9ca3af" strokeWidth="2" />
      <line x1="50" y1="5" x2="50" y2="-5" stroke="#9ca3af" strokeWidth="2" />
    </g>
  );
}

function Servo({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  const angle = component.properties.angle || 90;
  
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      {/* Body */}
      <rect 
        x="0" y="20" width="50" height="40" 
        rx="4" 
        fill="#3b82f6" 
        stroke={isSelected ? "#3b82f6" : "#1d4ed8"}
        strokeWidth={isSelected ? 3 : 2}
      />
      {/* Top */}
      <rect x="10" y="0" width="30" height="20" rx="2" fill="#1e293b" />
      {/* Shaft */}
      <circle cx="25" cy="10" r="8" fill="#6b7280" />
      {/* Arm */}
      <line 
        x1="25" y1="10" 
        x2={25 + 15 * Math.cos(((angle - 90) * Math.PI) / 180)} 
        y2={10 + 15 * Math.sin(((angle - 90) * Math.PI) / 180)}
        stroke="#9ca3af" 
        strokeWidth="4" 
        strokeLinecap="round"
      />
    </g>
  );
}

function Buzzer({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  const isPlaying = component.properties.isPlaying;
  
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      <circle 
        cx="20" cy="20" r="18" 
        fill="#1f2937" 
        stroke={isSelected ? "#3b82f6" : isPlaying ? "#f59e0b" : "#4b5563"}
        strokeWidth={isSelected ? 3 : 2}
      />
      <circle cx="20" cy="20" r="8" fill="#374151" />
      {/* Sound waves */}
      {isPlaying && (
        <>
          <path d="M38 10 Q45 20 38 30" stroke="#f59e0b" strokeWidth="2" fill="none" opacity="0.8" />
          <path d="M44 5 Q55 20 44 35" stroke="#f59e0b" strokeWidth="2" fill="none" opacity="0.5" />
        </>
      )}
    </g>
  );
}

function LCD1602({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  const text = component.properties.text || '';
  const backlight = component.properties.backlight !== false;
  
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      <rect 
        x="0" y="0" width="160" height="60" 
        rx="4" 
        fill="#0f172a" 
        stroke={isSelected ? "#3b82f6" : "#334155"}
        strokeWidth={isSelected ? 3 : 2}
      />
      {/* Screen */}
      <rect 
        x="10" y="10" width="140" height="40" 
        fill={backlight ? "#22c55e" : "#064e3b"}
        opacity={backlight ? 0.3 : 0.1}
      />
      {/* Text */}
      <text 
        x="15" y="30" 
        fill={backlight ? "#064e3b" : "#065f46"} 
        fontSize="10" 
        fontFamily="monospace"
      >
        {text.slice(0, 16)}
      </text>
      <text 
        x="15" y="45" 
        fill={backlight ? "#064e3b" : "#065f46"} 
        fontSize="10" 
        fontFamily="monospace"
      >
        {text.slice(16, 32)}
      </text>
    </g>
  );
}

function OLED12864({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      <rect 
        x="0" y="0" width="100" height="80" 
        rx="4" 
        fill="#1e293b" 
        stroke={isSelected ? "#3b82f6" : "#334155"}
        strokeWidth={isSelected ? 3 : 2}
      />
      <rect 
        x="10" y="15" width="80" height="50" 
        fill="#000000"
        stroke="#374151"
        strokeWidth="1"
      />
      <text x="50" y="10" fill="#64748b" fontSize="6" textAnchor="middle">OLED 128x64</text>
    </g>
  );
}

function Resistor({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      <line x1="0" y1="10" x2="15" y2="10" stroke="#9ca3af" strokeWidth="3" />
      <rect 
        x="15" y="2" width="30" height="16" 
        fill="#fbbf24" 
        stroke={isSelected ? "#3b82f6" : "#d97706"}
        strokeWidth={isSelected ? 3 : 1}
      />
      <line x1="45" y1="10" x2="60" y2="10" stroke="#9ca3af" strokeWidth="3" />
    </g>
  );
}

function Breadboard({ component, isSelected, onClick }: { 
  component: CircuitComponent; 
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <g 
      transform={`translate(${component.x}, ${component.y}) rotate(${component.rotation})`}
      className={cn(
        "cursor-pointer transition-all",
        isSelected && "drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
      )}
      onClick={onClick}
    >
      <rect 
        x="0" y="0" width="400" height="150" 
        rx="4" 
        fill="#f8fafc" 
        stroke={isSelected ? "#3b82f6" : "#cbd5e1"}
        strokeWidth={isSelected ? 3 : 2}
      />
      {/* Power rails */}
      <rect x="5" y="5" width="390" height="15" fill="#ef4444" opacity="0.2" />
      <rect x="5" y="25" width="390" height="15" fill="#3b82f6" opacity="0.2" />
      <rect x="5" y="110" width="390" height="15" fill="#ef4444" opacity="0.2" />
      <rect x="5" y="130" width="390" height="15" fill="#3b82f6" opacity="0.2" />
      {/* Holes pattern */}
      {Array.from({ length: 10 }).map((_, row) => (
        <g key={row}>
          {Array.from({ length: 30 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={15 + col * 12.5}
              cy={50 + row * 10}
              r="3"
              fill="#1e293b"
              opacity="0.3"
            />
          ))}
        </g>
      ))}
    </g>
  );
}

// Component renderer mapping
const componentRenderers: Record<string, React.FC<{
  component: CircuitComponent;
  isSelected: boolean;
  onClick: () => void;
}>> = {
  'arduino-uno': ArduinoUno,
  'arduino-nano': ArduinoNano,
  'esp32': ESP32,
  'led-red': LED,
  'led-green': LED,
  'led-blue': LED,
  'rgb-led': RGBLED,
  'push-button': PushButton,
  'slide-switch': PushButton,
  'potentiometer': Potentiometer,
  'servo': Servo,
  'buzzer': Buzzer,
  'lcd1602': LCD1602,
  'oled12864': OLED12864,
  'resistor': Resistor,
  'breadboard': Breadboard,
};

export function CircuitCanvas() {
  const { state, dispatch } = useApp();
  const canvasRef = useRef<SVGSVGElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const componentType = e.dataTransfer.getData('componentType');
    if (!componentType) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (e.clientX - rect.left - state.canvasOffset.x) / state.zoom;
    const y = (e.clientY - rect.top - state.canvasOffset.y) / state.zoom;

    const newComponent: CircuitComponent = {
      id: `comp-${Date.now()}`,
      type: componentType,
      x: Math.round(x / 10) * 10,
      y: Math.round(y / 10) * 10,
      rotation: 0,
      properties: {},
      pinStates: {},
    };

    // Copy default properties from component library
    const libComponent = componentLibrary.find(c => c.id === componentType);
    if (libComponent?.properties) {
      newComponent.properties = { ...libComponent.properties };
    }

    dispatch({ type: 'ADD_COMPONENT', payload: newComponent });
  }, [dispatch, state.canvasOffset, state.zoom]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }, []);

  const handleComponentClick = (componentId: string) => {
    dispatch({ type: 'SELECT_COMPONENT', payload: componentId });
  };

  const handleComponentMouseDown = (e: React.MouseEvent, componentId: string) => {
    e.stopPropagation();
    const component = state.components.find(c => c.id === componentId);
    if (!component) return;

    setIsDragging(true);
    setDragOffset({
      x: e.clientX / state.zoom - component.x,
      y: e.clientY / state.zoom - component.y,
    });
    dispatch({ type: 'SELECT_COMPONENT', payload: componentId });
  };

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging && state.selectedComponent) {
      const newX = (e.clientX / state.zoom) - dragOffset.x;
      const newY = (e.clientY / state.zoom) - dragOffset.y;
      
      dispatch({
        type: 'UPDATE_COMPONENT',
        payload: {
          id: state.selectedComponent,
          updates: {
            x: Math.round(newX / 10) * 10,
            y: Math.round(newY / 10) * 10,
          },
        },
      });
    } else if (isPanning) {
      dispatch({
        type: 'SET_CANVAS_OFFSET',
        payload: {
          x: state.canvasOffset.x + (e.clientX - panStart.x),
          y: state.canvasOffset.y + (e.clientY - panStart.y),
        },
      });
      setPanStart({ x: e.clientX, y: e.clientY });
    }
  }, [isDragging, isPanning, state.selectedComponent, dragOffset, state.canvasOffset, state.zoom, panStart, dispatch]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsPanning(false);
  }, []);

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (e.target === canvasRef.current || (e.target as Element).tagName === 'rect') {
      dispatch({ type: 'SELECT_COMPONENT', payload: null });
      setIsPanning(true);
      setPanStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleZoomIn = () => {
    dispatch({ type: 'SET_ZOOM', payload: state.zoom * 1.2 });
  };

  const handleZoomOut = () => {
    dispatch({ type: 'SET_ZOOM', payload: state.zoom / 1.2 });
  };

  const handleZoomReset = () => {
    dispatch({ type: 'SET_ZOOM', payload: 1 });
    dispatch({ type: 'SET_CANVAS_OFFSET', payload: { x: 0, y: 0 } });
  };

  const handleDelete = () => {
    if (state.selectedComponent) {
      dispatch({ type: 'REMOVE_COMPONENT', payload: state.selectedComponent });
    }
  };

  const handleRotate = () => {
    if (state.selectedComponent) {
      const component = state.components.find(c => c.id === state.selectedComponent);
      if (component) {
        const rotations: Array<0 | 90 | 180 | 270> = [0, 90, 180, 270];
        const currentIndex = rotations.indexOf(component.rotation);
        const nextRotation = rotations[(currentIndex + 1) % 4];
        dispatch({
          type: 'UPDATE_COMPONENT',
          payload: {
            id: state.selectedComponent,
            updates: { rotation: nextRotation },
          },
        });
      }
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        handleDelete();
      } else if (e.key === 'r' || e.key === 'R') {
        handleRotate();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.selectedComponent]);

  return (
    <div className="flex-1 flex flex-col bg-background relative overflow-hidden">
      {/* Toolbar */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-1 bg-card/90 backdrop-blur rounded-lg p-1 shadow-lg">
        <Button variant="ghost" size="icon" onClick={handleZoomIn} className="w-8 h-8">
          <ZoomIn className="w-4 h-4" />
        </Button>
        <span className="text-xs px-2 min-w-[50px] text-center">
          {Math.round(state.zoom * 100)}%
        </span>
        <Button variant="ghost" size="icon" onClick={handleZoomOut} className="w-8 h-8">
          <ZoomOut className="w-4 h-4" />
        </Button>
        <div className="w-px h-4 bg-border mx-1" />
        <Button variant="ghost" size="icon" onClick={handleZoomReset} className="w-8 h-8">
          <Maximize className="w-4 h-4" />
        </Button>
        <div className="w-px h-4 bg-border mx-1" />
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleRotate}
          disabled={!state.selectedComponent}
          className="w-8 h-8"
        >
          <RotateCw className="w-4 h-4" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleDelete}
          disabled={!state.selectedComponent}
          className="w-8 h-8 text-destructive"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Grid toggle */}
      <div className="absolute top-4 right-4 z-10">
        <Button variant="ghost" size="icon" className="w-8 h-8 bg-card/90 backdrop-blur">
          <Grid3X3 className="w-4 h-4" />
        </Button>
      </div>

      {/* Canvas */}
      <svg
        ref={canvasRef}
        className="flex-1 w-full h-full canvas-grid cursor-grab active:cursor-grabbing"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <g transform={`translate(${state.canvasOffset.x}, ${state.canvasOffset.y}) scale(${state.zoom})`}>
          {/* Grid lines */}
          <defs>
            <pattern id="smallGrid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(59, 130, 246, 0.05)" strokeWidth="0.5"/>
            </pattern>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <rect width="50" height="50" fill="url(#smallGrid)"/>
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(59, 130, 246, 0.1)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect x="-5000" y="-5000" width="10000" height="10000" fill="url(#grid)" />

          {/* Wires */}
          {state.wires.map((wire) => {
            const fromComp = state.components.find(c => c.id === wire.from.componentId);
            const toComp = state.components.find(c => c.id === wire.to.componentId);
            if (!fromComp || !toComp) return null;

            const fromPin = componentLibrary
              .find(c => c.id === fromComp.type)
              ?.pins.find(p => p.id === wire.from.pinId);
            const toPin = componentLibrary
              .find(c => c.id === toComp.type)
              ?.pins.find(p => p.id === wire.to.pinId);
            if (!fromPin || !toPin) return null;

            const x1 = fromComp.x + fromPin.x;
            const y1 = fromComp.y + fromPin.y;
            const x2 = toComp.x + toPin.x;
            const y2 = toComp.y + toPin.y;

            return (
              <line
                key={wire.id}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={wire.color}
                strokeWidth="3"
                strokeLinecap="round"
                className={state.simulationState === 'running' ? 'wire-signal' : ''}
              />
            );
          })}

          {/* Components */}
          {state.components.map((component) => {
            const Renderer = componentRenderers[component.type];
            if (!Renderer) return null;

            return (
              <g 
                key={component.id}
                onMouseDown={(e) => handleComponentMouseDown(e, component.id)}
              >
                <Renderer
                  component={component}
                  isSelected={state.selectedComponent === component.id}
                  onClick={() => handleComponentClick(component.id)}
                />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Hint */}
      {state.components.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center text-muted-foreground">
            <MousePointer2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">Drag components here</p>
            <p className="text-sm">Select components from the sidebar and drag them to the canvas</p>
          </div>
        </div>
      )}
    </div>
  );
}
