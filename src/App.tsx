import { useEffect } from 'react';
import { AppProvider, useApp } from '@/store';
import { Header } from '@/components/Header';
import { ComponentLibrary } from '@/components/ComponentLibrary';
import { CircuitCanvas } from '@/components/CircuitCanvas';
import { CodeEditor } from '@/components/CodeEditor';
import { SerialMonitor } from '@/components/SerialMonitor';
import { StatusBar } from '@/components/StatusBar';
import { useSimulation } from '@/hooks/useSimulation';
import { Toaster } from '@/components/ui/sonner';

function AppContent() {
  const { state } = useApp();
  useSimulation();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case 'r':
            e.preventDefault();
            // Toggle simulation
            break;
          case 's':
            e.preventDefault();
            // Save project
            break;
          case 'o':
            e.preventDefault();
            // Open project
            break;
          case 'n':
            e.preventDefault();
            // New project
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Component Library */}
        {state.leftPanelOpen && (
          <ComponentLibrary />
        )}

        {/* Center and Right Panels */}
        <div className="flex-1 flex">
          {/* Circuit Canvas */}
          <div className="flex-1 min-w-0">
            <CircuitCanvas />
          </div>

          {/* Divider */}
          <div className="w-px bg-border shrink-0" />

          {/* Right Panel - Code Editor + Serial Monitor */}
          <div className="w-[45%] min-w-[300px] flex flex-col">
            {/* Code Editor */}
            <div className="flex-1 min-h-0">
              <CodeEditor />
            </div>

            {/* Divider */}
            <div className="h-px bg-border shrink-0" />

            {/* Serial Monitor */}
            <div className="h-[30%] min-h-[150px]">
              <SerialMonitor />
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <StatusBar />

      {/* Toast notifications */}
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
