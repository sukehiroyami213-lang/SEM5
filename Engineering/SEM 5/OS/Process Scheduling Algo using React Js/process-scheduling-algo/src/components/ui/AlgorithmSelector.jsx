import React, { useState } from 'react';
import Select from './Select';
import Icon from '../AppIcon';

const AlgorithmSelector = ({ 
  value = 'fcfs', 
  onChange = () => {}, 
  className = "",
  disabled = false 
}) => {
  const algorithmOptions = [
    {
      value: 'fcfs',
      label: 'First-Come First-Served (FCFS)',
      description: 'Processes are executed in the order they arrive'
    },
    {
      value: 'sjf',
      label: 'Shortest Job First (SJF)',
      description: 'Process with shortest burst time executes first'
    },
    {
      value: 'srtf',
      label: 'Shortest Remaining Time First (SRTF)',
      description: 'Preemptive version of SJF algorithm'
    },
    {
      value: 'rr',
      label: 'Round Robin (RR)',
      description: 'Each process gets equal time slice in circular order'
    },
    {
      value: 'priority',
      label: 'Priority Scheduling',
      description: 'Processes execute based on priority values'
    },
    {
      value: 'priority_preemptive',
      label: 'Priority Scheduling (Preemptive)',
      description: 'Higher priority processes can interrupt lower priority ones'
    }
  ];

  const getAlgorithmIcon = (algorithm) => {
    const iconMap = {
      'fcfs': 'ArrowRight',
      'sjf': 'Timer',
      'srtf': 'Clock',
      'rr': 'RotateCcw',
      'priority': 'TrendingUp',
      'priority_preemptive': 'Zap'
    };
    return iconMap?.[algorithm] || 'Cpu';
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center space-x-2 mb-3">
        <Icon 
          name={getAlgorithmIcon(value)} 
          size={20} 
          color="var(--color-primary)"
          strokeWidth={2}
        />
        <h3 className="text-sm font-medium text-foreground">
          Scheduling Algorithm
        </h3>
      </div>
      <Select
        label="Choose Algorithm"
        description="Select the CPU scheduling algorithm to simulate"
        options={algorithmOptions}
        value={value}
        onChange={onChange}
        disabled={disabled}
        searchable={false}
        placeholder="Select scheduling algorithm..."
        className="w-full"
      />
      {/* Algorithm Info Card */}
      {value && (
        <div className="mt-4 p-4 bg-muted/30 border border-border rounded-lg">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-md flex items-center justify-center mt-0.5">
              <Icon 
                name={getAlgorithmIcon(value)} 
                size={16} 
                color="var(--color-primary)"
                strokeWidth={2}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-foreground mb-1">
                {algorithmOptions?.find(opt => opt?.value === value)?.label}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {algorithmOptions?.find(opt => opt?.value === value)?.description}
              </p>
              
              {/* Additional algorithm-specific info */}
              {value === 'rr' && (
                <div className="mt-2 text-xs text-accent font-medium">
                  <Icon name="Info" size={12} className="inline mr-1" />
                  Requires time quantum configuration
                </div>
              )}
              
              {(value === 'priority' || value === 'priority_preemptive') && (
                <div className="mt-2 text-xs text-accent font-medium">
                  <Icon name="Info" size={12} className="inline mr-1" />
                  Requires priority values for each process
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlgorithmSelector;