import { 
  Cpu, 
  MousePointerClick, 
  Lightbulb, 
  Monitor, 
  Gauge, 
  Battery, 
  Layers,
  ChevronRight,
  Search
} from 'lucide-react';
import { useState } from 'react';
import { componentLibrary, categoryIcons } from '@/data/components';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ElementType> = {
  Cpu,
  MousePointerClick,
  Lightbulb,
  Monitor,
  Gauge,
  Battery,
  Layers,
};

export function ComponentLibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['boards', 'outputs']);

  const categories = Array.from(new Set(componentLibrary.map(c => c.category)));
  
  const filteredComponents = searchQuery
    ? componentLibrary.filter(c => 
        c.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : componentLibrary;

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleDragStart = (e: React.DragEvent, componentType: string) => {
    e.dataTransfer.setData('componentType', componentType);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const getComponentsByCategory = (category: string) => {
    return filteredComponents.filter(c => c.category === category);
  };

  const formatCategoryName = (category: string) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  return (
    <div className="w-64 bg-card border-r border-border flex flex-col shrink-0">
      {/* Header */}
      <div className="p-3 border-b border-border">
        <h2 className="font-semibold text-sm mb-2">Components</h2>
        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search components..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 h-8 text-sm"
          />
        </div>
      </div>

      {/* Component List */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {searchQuery ? (
            // Search results - flat list
            <div className="space-y-1">
              {filteredComponents.map((component) => (
                <div
                  key={component.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, component.id)}
                  className="flex items-center gap-2 p-2 rounded-md hover:bg-secondary cursor-grab active:cursor-grabbing transition-colors"
                >
                  <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center shrink-0">
                    <span className="text-xs font-mono">{component.name.charAt(0)}</span>
                  </div>
                  <span className="text-sm truncate">{component.name}</span>
                </div>
              ))}
              {filteredComponents.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No components found
                </p>
              )}
            </div>
          ) : (
            // Category view
            <div className="space-y-1">
              {categories.map((category) => {
                const components = getComponentsByCategory(category);
                const isExpanded = expandedCategories.includes(category);
                const Icon = iconMap[categoryIcons[category]] || Layers;

                if (components.length === 0) return null;

                return (
                  <div key={category} className="mb-1">
                    <button
                      onClick={() => toggleCategory(category)}
                      className="w-full flex items-center gap-2 p-2 rounded-md hover:bg-secondary transition-colors"
                    >
                      <Icon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium flex-1 text-left">
                        {formatCategoryName(category)}
                      </span>
                      <ChevronRight 
                        className={cn(
                          "w-4 h-4 text-muted-foreground transition-transform",
                          isExpanded && "rotate-90"
                        )} 
                      />
                    </button>
                    
                    {isExpanded && (
                      <div className="ml-2 mt-1 space-y-1">
                        {components.map((component) => (
                          <div
                            key={component.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, component.id)}
                            className="flex items-center gap-2 p-2 rounded-md hover:bg-secondary cursor-grab active:cursor-grabbing transition-colors"
                          >
                            <div className="w-6 h-6 bg-secondary/50 rounded flex items-center justify-center shrink-0">
                              <span className="text-xs">{component.name.charAt(0)}</span>
                            </div>
                            <span className="text-sm truncate">{component.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="p-3 border-t border-border text-xs text-muted-foreground">
        <p>Drag components to the canvas</p>
      </div>
    </div>
  );
}
