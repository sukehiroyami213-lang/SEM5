import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SimulationControls = ({ 
  onStartSimulation = () => {},
  onStepThrough = () => {},
  onReset = () => {},
  onExport = () => {},
  isSimulating = false,
  canSimulate = false,
  hasResults = false,
  className = ""
}) => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await onExport();
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 shadow-educational ${className}`}>
      <div className="flex items-center space-x-2 mb-4">
        <Icon 
          name="Play" 
          size={20} 
          color="var(--color-primary)"
          strokeWidth={2}
        />
        <h3 className="text-sm font-medium text-foreground">
          Simulation Controls
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Start Simulation */}
        <Button
          variant="default"
          onClick={onStartSimulation}
          disabled={!canSimulate || isSimulating}
          iconName="Play"
          iconPosition="left"
          iconSize={16}
          className="w-full"
        >
          {isSimulating ? 'Running...' : 'Start Simulation'}
        </Button>

        {/* Step Through */}
        <Button
          variant="secondary"
          onClick={onStepThrough}
          disabled={!canSimulate || isSimulating}
          iconName="SkipForward"
          iconPosition="left"
          iconSize={16}
          className="w-full"
        >
          Step Through
        </Button>

        {/* Reset */}
        <Button
          variant="outline"
          onClick={onReset}
          disabled={isSimulating}
          iconName="RotateCcw"
          iconPosition="left"
          iconSize={16}
          className="w-full"
        >
          Reset
        </Button>

        {/* Export Results */}
        <Button
          variant="ghost"
          onClick={handleExport}
          disabled={!hasResults || isExporting}
          loading={isExporting}
          iconName="Download"
          iconPosition="left"
          iconSize={16}
          className="w-full"
        >
          Export Results
        </Button>
      </div>

      {/* Status Indicator */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              isSimulating ? 'bg-success animate-pulse' : hasResults ?'bg-accent': 'bg-muted-foreground'
            }`} />
            <span className="text-muted-foreground">
              Status: {
                isSimulating ? 'Simulating' : hasResults ?'Complete': 'Ready'
              }
            </span>
          </div>
          
          {!canSimulate && (
            <div className="flex items-center space-x-1 text-warning">
              <Icon name="AlertTriangle" size={14} />
              <span className="text-xs">Add processes to simulate</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SimulationControls;