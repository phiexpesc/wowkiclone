import { useApp } from '@/store';
import { 
  Circle, 
  Cpu, 
  MemoryStick, 
  Clock, 
  Activity,
  Zap,
  Wifi,
  Bluetooth
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function StatusBar() {
  const { state } = useApp();

  const getStatusColor = () => {
    switch (state.simulationState) {
      case 'running':
        return 'bg-emerald-500';
      case 'paused':
        return 'bg-amber-500';
      case 'stopped':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusText = () => {
    switch (state.simulationState) {
      case 'running':
        return 'Running';
      case 'paused':
        return 'Paused';
      case 'stopped':
        return 'Stopped';
      default:
        return 'Unknown';
    }
  };

  const boardInfo = state.currentProject?.board || 'arduino-uno';
  const hasWiFi = boardInfo.includes('esp32');
  const hasBluetooth = boardInfo.includes('esp32');

  return (
    <div className="h-7 bg-card border-t border-border flex items-center px-3 text-xs shrink-0">
      {/* Left section - Status */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Circle className={cn("w-2.5 h-2.5 fill-current", getStatusColor())} />
          <span className="font-medium">{getStatusText()}</span>
        </div>
        
        {state.simulationState === 'running' && (
          <>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Activity className="w-3.5 h-3.5" />
              <span>{state.simulationStatus.fps || 60} FPS</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <MemoryStick className="w-3.5 h-3.5" />
              <span>{state.simulationStatus.memory || 2} KB</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span>{Math.floor(state.simulationStatus.uptime / 1000) || 0}s</span>
            </div>
          </>
        )}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Right section - Board info */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Cpu className="w-3.5 h-3.5" />
          <span className="capitalize">{boardInfo.replace('-', ' ')}</span>
        </div>
        
        {hasWiFi && (
          <div className="flex items-center gap-1.5 text-cyan-500">
            <Wifi className="w-3.5 h-3.5" />
            <span>WiFi</span>
          </div>
        )}
        
        {hasBluetooth && (
          <div className="flex items-center gap-1.5 text-blue-500">
            <Bluetooth className="w-3.5 h-3.5" />
            <span>BLE</span>
          </div>
        )}
        
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Zap className="w-3.5 h-3.5" />
          <span>5V</span>
        </div>
        
        <div className="w-px h-3 bg-border mx-1" />
        
        <span className="text-muted-foreground">
          {state.components.length} components
        </span>
        
        <span className="text-muted-foreground">
          {state.wires.length} connections
        </span>
      </div>
    </div>
  );
}
