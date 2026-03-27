import { 
  Play, 
  Pause, 
  Square, 
  RotateCcw, 
  Save, 
  FolderOpen, 
  FilePlus, 
  ChevronDown,
  Cpu,
  Settings,
  User,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useApp } from '@/store';
import { boardOptions, exampleProjects } from '@/data/components';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export function Header() {
  const { state, dispatch } = useApp();
  const [examplesOpen, setExamplesOpen] = useState(false);

  const handleNewProject = () => {
    dispatch({ 
      type: 'NEW_PROJECT', 
      payload: { name: 'Untitled Project', board: 'arduino-uno' } 
    });
  };

  const handleLoadExample = (example: typeof exampleProjects[0]) => {
    dispatch({
      type: 'SET_PROJECT',
      payload: {
        id: Date.now().toString(),
        name: example.name,
        board: example.board,
        code: example.code,
        components: [],
        wires: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
    setExamplesOpen(false);
  };

  const handleSimulationToggle = () => {
    if (state.simulationState === 'running') {
      dispatch({ type: 'SET_SIMULATION_STATE', payload: 'paused' });
    } else {
      dispatch({ type: 'SET_SIMULATION_STATE', payload: 'running' });
    }
  };

  const handleStop = () => {
    dispatch({ type: 'SET_SIMULATION_STATE', payload: 'stopped' });
    dispatch({ type: 'CLEAR_SERIAL_MESSAGES' });
  };

  return (
    <header className="h-14 bg-card border-b border-border flex items-center px-4 gap-4 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 mr-4">
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-lg hidden sm:block">CircuitCraft</span>
      </div>

      {/* File Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-1">
            File
            <ChevronDown className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          <DropdownMenuItem onClick={handleNewProject}>
            <FilePlus className="w-4 h-4 mr-2" />
            New Project
          </DropdownMenuItem>
          <DropdownMenuItem>
            <FolderOpen className="w-4 h-4 mr-2" />
            Open Project
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Save className="w-4 h-4 mr-2" />
            Save Project
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <Dialog open={examplesOpen} onOpenChange={setExamplesOpen}>
            <DialogTrigger asChild>
              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                <Cpu className="w-4 h-4 mr-2" />
                Examples
              </DropdownMenuItem>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Example Projects</DialogTitle>
                <DialogDescription>
                  Choose an example project to get started
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                {exampleProjects.map((example) => (
                  <button
                    key={example.id}
                    onClick={() => handleLoadExample(example)}
                    className="text-left p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-colors"
                  >
                    <h3 className="font-semibold text-foreground">{example.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{example.description}</p>
                    <span className="text-xs text-accent mt-2 inline-block">
                      {boardOptions.find(b => b.id === example.board)?.name || example.board}
                    </span>
                  </button>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Board Selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-2">
            <Cpu className="w-4 h-4" />
            <span className="hidden sm:inline">
              {boardOptions.find(b => b.id === (state.currentProject?.board || 'arduino-uno'))?.name || 'Arduino Uno'}
            </span>
            <ChevronDown className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          {boardOptions.map((board) => (
            <DropdownMenuItem 
              key={board.id}
              onClick={() => dispatch({ 
                type: 'NEW_PROJECT', 
                payload: { name: state.currentProject?.name || 'New Project', board: board.id } 
              })}
            >
              {board.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Simulation Controls */}
      <div className="flex items-center gap-1 bg-secondary/50 rounded-lg p-1">
        <Button
          variant={state.simulationState === 'running' ? 'default' : 'ghost'}
          size="sm"
          onClick={handleSimulationToggle}
          className={`gap-1 ${state.simulationState === 'running' ? 'bg-amber-500 hover:bg-amber-600' : 'bg-emerald-500 hover:bg-emerald-600'}`}
        >
          {state.simulationState === 'running' ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">
            {state.simulationState === 'running' ? 'Pause' : 'Start'}
          </span>
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={handleStop}
          disabled={state.simulationState === 'stopped'}
          className="gap-1 text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Square className="w-4 h-4" />
          <span className="hidden sm:inline">Stop</span>
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => dispatch({ type: 'SET_CANVAS_OFFSET', payload: { x: 0, y: 0 } })}
          className="gap-1"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="hidden sm:inline">Reset</span>
        </Button>
      </div>

      {/* Settings & User */}
      <div className="flex items-center gap-1 ml-2">
        <Button variant="ghost" size="icon" className="w-8 h-8">
          <Settings className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="w-8 h-8">
          <User className="w-4 h-4" />
        </Button>
      </div>
    </header>
  );
}
