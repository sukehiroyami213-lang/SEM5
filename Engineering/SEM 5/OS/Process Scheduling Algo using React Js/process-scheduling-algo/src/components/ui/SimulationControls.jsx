import React, { useState } from 'react';
import Button from './Button';
import Icon from '../AppIcon';

const SimulationControls = ({ 
  isRunning = false,
  isPaused = false,
  canStep = true,
  canReset = true,
  onPlay = () => {},
  onPause = () => {},
  onStop = () => {},
  onStep = () => {},
  onReset = () => {},
  onSpeedChange = () => {},
  speed = 1,
  className = ""
}) => {
  const [currentSpeed, setCurrentSpeed] = useState(speed);

  const speedOptions = [
    { value: 0.5, label: '0.5x', icon: 'Turtle' },
    { value: 1, label: '1x', icon: 'Play' },
    { value: 1.5, label: '1.5x', icon: 'FastForward' },
    { value: 2, label: '2x', icon: 'Zap' }
  ];

  const handleSpeedChange = (newSpeed) => {
    setCurrentSpeed(newSpeed);
    onSpeedChange(newSpeed);
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 shadow-educational ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon 
            name="Settings" 
            size={20} 
            color="var(--color-primary)"
            strokeWidth={2}
          />
          <h3 className="text-sm font-medium text-foreground">
            Simulation Controls
          </h3>
        </div>
        
        {/* Status Indicator */}
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${
            isRunning && !isPaused ? 'bg-success animate-pulse' : isPaused ?'bg-warning': 'bg-muted-foreground'
          }`} />
          <span className="text-xs text-muted-foreground font-medium">
            {isRunning && !isPaused ? 'Running' : isPaused ?'Paused': 'Stopped'}
          </span>
        </div>
      </div>
      {/* Main Control Buttons */}
      <div className="flex items-center space-x-2 mb-4">
        {!isRunning || isPaused ? (
          <Button
            variant="default"
            size="sm"
            onClick={onPlay}
            className="flex-1"
            iconName="Play"
            iconPosition="left"
            iconSize={16}
          >
            {isPaused ? 'Resume' : 'Start'}
          </Button>
        ) : (
          <Button
            variant="secondary"
            size="sm"
            onClick={onPause}
            className="flex-1"
            iconName="Pause"
            iconPosition="left"
            iconSize={16}
          >
            Pause
          </Button>
        )}

        <Button
          variant="outline"
          size="sm"
          onClick={onStop}
          disabled={!isRunning && !isPaused}
          iconName="Square"
          iconPosition="left"
          iconSize={16}
        >
          Stop
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onStep}
          disabled={!canStep || (isRunning && !isPaused)}
          iconName="SkipForward"
          iconPosition="left"
          iconSize={16}
        >
          Step
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          disabled={!canReset}
          iconName="RotateCcw"
          iconSize={16}
        />
      </div>
      {/* Speed Control */}
      <div className="space-y-2">
        <label className="text-xs font-medium text-muted-foreground">
          Animation Speed
        </label>
        <div className="flex items-center space-x-1">
          {speedOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={currentSpeed === option?.value ? "default" : "ghost"}
              size="xs"
              onClick={() => handleSpeedChange(option?.value)}
              className="flex-1 text-xs"
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Progress Indicator */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
          <span>Progress</span>
          <span>Step 0 of 0</span>
        </div>
        <div className="w-full bg-muted rounded-full h-1.5">
          <div 
            className="bg-primary h-1.5 rounded-full transition-all duration-300 ease-out"
            style={{ width: '0%' }}
          />
        </div>
      </div>
      {/* Quick Actions */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">
            Quick Actions
          </span>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="xs"
              className="text-xs"
              iconName="SkipBack"
              iconSize={12}
            >
              Start
            </Button>
            <Button
              variant="ghost"
              size="xs"
              className="text-xs"
              iconName="SkipForward"
              iconSize={12}
            >
              End
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimulationControls;