import { useRef, useEffect, useState } from 'react';
import { useApp } from '@/store';
import { 
  Trash2, 
  Download, 
  Pause, 
  Play,
  Settings,
  Terminal,
  Send
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

const baudRates = [
  '300', '1200', '2400', '4800', '9600', '19200', 
  '38400', '57600', '74880', '115200', '230400', '250000'
];

export function SerialMonitor() {
  const { state, dispatch } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [autoScroll] = useState(true);
  const [baudRate, setBaudRate] = useState('9600');
  const [showTimestamp, setShowTimestamp] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll to bottom
  useEffect(() => {
    if (autoScroll && scrollRef.current && !isPaused) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [state.serialMessages, autoScroll, isPaused]);

  const handleClear = () => {
    dispatch({ type: 'CLEAR_SERIAL_MESSAGES' });
  };

  const handleDownload = () => {
    const content = state.serialMessages
      .map(m => `${showTimestamp ? `[${m.timestamp.toISOString()}] ` : ''}${m.content}`)
      .join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `serial-log-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    dispatch({
      type: 'ADD_SERIAL_MESSAGE',
      payload: {
        id: Date.now().toString(),
        type: 'sent',
        content: inputValue,
        timestamp: new Date(),
      },
    });
    setInputValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="h-48 bg-card border-t border-border flex flex-col shrink-0">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-secondary/30">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Serial Monitor</span>
          <span className={cn(
            "ml-2 px-2 py-0.5 rounded text-xs",
            state.simulationState === 'running' 
              ? "bg-emerald-500/20 text-emerald-500" 
              : "bg-muted text-muted-foreground"
          )}>
            {state.simulationState === 'running' ? 'Connected' : 'Disconnected'}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Baud Rate */}
          <Select value={baudRate} onValueChange={setBaudRate}>
            <SelectTrigger className="w-24 h-7 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {baudRates.map((rate) => (
                <SelectItem key={rate} value={rate} className="text-xs">
                  {rate} baud
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Controls */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-7 h-7"
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </Button>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-7 h-7"
            onClick={handleDownload}
            disabled={state.serialMessages.length === 0}
          >
            <Download className="w-3.5 h-3.5" />
          </Button>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-7 h-7 text-destructive"
            onClick={handleClear}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>

          <Button 
            variant="ghost" 
            size="icon" 
            className="w-7 h-7"
            onClick={() => setShowTimestamp(!showTimestamp)}
          >
            <Settings className={cn("w-3.5 h-3.5", showTimestamp && "text-primary")} />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-3 font-mono text-sm bg-background"
      >
        {state.serialMessages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            <p className="text-sm">Serial monitor is {state.simulationState === 'running' ? 'ready' : 'disconnected'}</p>
          </div>
        ) : (
          <div className="space-y-1">
            {state.serialMessages.map((message) => (
              <div 
                key={message.id}
                className={cn(
                  "break-all",
                  message.type === 'sent' 
                    ? "text-primary" 
                    : "text-foreground"
                )}
              >
                {showTimestamp && (
                  <span className="text-muted-foreground text-xs mr-2">
                    [{message.timestamp.toLocaleTimeString()}]
                  </span>
                )}
                {message.type === 'sent' && (
                  <span className="text-primary mr-1">{'>'}</span>
                )}
                <span className="whitespace-pre-wrap">{message.content}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 px-3 py-2 border-t border-border bg-secondary/20">
        <Input
          placeholder="Type a message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={state.simulationState !== 'running'}
          className="flex-1 h-8 text-sm"
        />
        <Button 
          size="sm" 
          onClick={handleSend}
          disabled={state.simulationState !== 'running' || !inputValue.trim()}
          className="h-8 px-3"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
