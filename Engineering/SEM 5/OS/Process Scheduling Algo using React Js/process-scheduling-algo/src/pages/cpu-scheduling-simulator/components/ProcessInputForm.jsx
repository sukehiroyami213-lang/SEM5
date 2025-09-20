import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const ProcessInputForm = ({ 
  processes = [], 
  onAddProcess = () => {}, 
  onRemoveProcess = () => {},
  onClearAllProcesses = () => {},
  onUpdateProcess = () => {},
  selectedAlgorithm = 'fcfs',
  onAlgorithmChange = () => {},
  timeQuantum = 2,
  onTimeQuantumChange = () => {},
  className = ""
}) => {
  const [newProcess, setNewProcess] = useState({
    id: '',
    arrivalTime: '',
    burstTime: '',
    priority: ''
  });

  const [errors, setErrors] = useState({});

  const algorithmOptions = [
    { value: 'fcfs', label: 'First-Come First-Served (FCFS)' },
    { value: 'sjf', label: 'Shortest Job First (SJF)' },
    { value: 'rr', label: 'Round Robin (RR)' },
    { value: 'priority', label: 'Priority Scheduling' }
  ];

  const validateProcess = (process) => {
    const newErrors = {};
    
    if (!process.id?.trim()) {
      newErrors.id = 'Process ID is required';
    } else if (processes?.some(p => p?.id === process.id?.trim())) {
      newErrors.id = 'Process ID must be unique';
    }
    
    if (!process.arrivalTime || process.arrivalTime < 0) {
      newErrors.arrivalTime = 'Arrival time must be 0 or greater';
    }
    
    if (!process.burstTime || process.burstTime <= 0) {
      newErrors.burstTime = 'Burst time must be greater than 0';
    }
    
    if (selectedAlgorithm === 'priority' && (!process.priority || process.priority < 0)) {
      newErrors.priority = 'Priority must be 0 or greater';
    }
    
    return newErrors;
  };

  const handleAddProcess = () => {
    const processToAdd = {
      id: newProcess?.id?.trim(),
      arrivalTime: parseInt(newProcess?.arrivalTime) || 0,
      burstTime: parseInt(newProcess?.burstTime) || 0,
      priority: parseInt(newProcess?.priority) || 0
    };
    
    const validationErrors = validateProcess(processToAdd);
    
    if (Object.keys(validationErrors)?.length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    onAddProcess(processToAdd);
    setNewProcess({ id: '', arrivalTime: '', burstTime: '', priority: '' });
    setErrors({});
  };

  const handleInputChange = (field, value) => {
    setNewProcess(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleAddSampleProcesses = (sampleProcesses, shouldClearExisting = false) => {
    if (shouldClearExisting) {
      onClearAllProcesses();
      // Add processes after a brief delay to ensure state is cleared
      setTimeout(() => {
        sampleProcesses?.forEach(process => onAddProcess(process));
      }, 10);
    } else {
      // Check for duplicate IDs before adding
      const existingIds = processes?.map(p => p?.id) || [];
      const validProcesses = sampleProcesses?.filter(process => 
        !existingIds?.includes(process?.id)
      );
      
      if (validProcesses?.length < sampleProcesses?.length) {
        const duplicateCount = sampleProcesses?.length - validProcesses?.length;
        console.warn(`${duplicateCount} process(es) skipped due to duplicate IDs`);
      }
      
      validProcesses?.forEach(process => onAddProcess(process));
    }
  };

  const getProcessColor = (index) => {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500',
      'bg-pink-500', 'bg-indigo-500', 'bg-red-500', 'bg-teal-500'
    ];
    return colors?.[index % colors?.length];
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 shadow-educational ${className}`}>
      <div className="flex items-center space-x-2 mb-6">
        <Icon 
          name="Plus" 
          size={20} 
          color="var(--color-primary)"
          strokeWidth={2}
        />
        <h2 className="text-lg font-semibold text-foreground">
          Process Configuration
        </h2>
      </div>
      {/* Algorithm Selection */}
      <div className="mb-6">
        <Select
          label="Scheduling Algorithm"
          description="Choose the CPU scheduling algorithm to simulate"
          options={algorithmOptions}
          value={selectedAlgorithm}
          onChange={onAlgorithmChange}
          className="w-full"
        />
      </div>
      {/* Time Quantum for Round Robin */}
      {selectedAlgorithm === 'rr' && (
        <div className="mb-6">
          <Input
            label="Time Quantum"
            type="number"
            description="Time slice for Round Robin algorithm"
            value={timeQuantum}
            onChange={(e) => onTimeQuantumChange(parseInt(e?.target?.value) || 1)}
            min="1"
            className="w-full"
          />
        </div>
      )}
      {/* Process Input Form */}
      <div className="space-y-4 mb-6">
        <h3 className="text-sm font-medium text-foreground">Add New Process</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Process ID"
            type="text"
            placeholder="P1, P2, etc."
            value={newProcess?.id}
            onChange={(e) => handleInputChange('id', e?.target?.value)}
            error={errors?.id}
            required
          />
          
          <Input
            label="Arrival Time"
            type="number"
            placeholder="0"
            value={newProcess?.arrivalTime}
            onChange={(e) => handleInputChange('arrivalTime', e?.target?.value)}
            error={errors?.arrivalTime}
            min="0"
            required
          />
          
          <Input
            label="Burst Time"
            type="number"
            placeholder="5"
            value={newProcess?.burstTime}
            onChange={(e) => handleInputChange('burstTime', e?.target?.value)}
            error={errors?.burstTime}
            min="1"
            required
          />
          
          {selectedAlgorithm === 'priority' && (
            <Input
              label="Priority"
              type="number"
              placeholder="1"
              description="Lower number = higher priority"
              value={newProcess?.priority}
              onChange={(e) => handleInputChange('priority', e?.target?.value)}
              error={errors?.priority}
              min="0"
              required
            />
          )}
        </div>

        <Button
          variant="default"
          onClick={handleAddProcess}
          iconName="Plus"
          iconPosition="left"
          iconSize={16}
          className="w-full"
        >
          Add Process
        </Button>
      </div>
      {/* Process List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-foreground">
            Current Processes ({processes?.length})
          </h3>
          {processes?.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearAllProcesses}
              iconName="Trash2"
              iconSize={14}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              Clear All
            </Button>
          )}
        </div>

        {processes?.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Icon name="Inbox" size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">No processes added yet</p>
            <p className="text-xs mt-1">Add processes to start simulation</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {processes?.map((process, index) => (
              <div
                key={`${process.id}-${index}`}
                className="flex items-center justify-between p-3 bg-muted/30 border border-border rounded-md hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded ${getProcessColor(index)} shadow-sm`} />
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="font-medium text-foreground">
                        {process.id}
                      </span>
                      <span className="text-muted-foreground">
                        AT: {process.arrivalTime}
                      </span>
                      <span className="text-muted-foreground">
                        BT: {process.burstTime}
                      </span>
                      {selectedAlgorithm === 'priority' && (
                        <span className="text-muted-foreground">
                          P: {process.priority}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveProcess(index)}
                  iconName="X"
                  iconSize={14}
                  className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                  title={`Remove ${process.id}`}
                />
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Quick Add Presets */}
      <div className="mt-6 pt-4 border-t border-border">
        <p className="text-xs font-medium text-muted-foreground mb-3">
          Quick Add Sample Processes
        </p>
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleAddSampleProcesses([
                { id: 'P1', arrivalTime: 0, burstTime: 5, priority: 2 },
                { id: 'P2', arrivalTime: 1, burstTime: 3, priority: 1 },
                { id: 'P3', arrivalTime: 2, burstTime: 8, priority: 3 }
              ])}
              className="text-xs"
            >
              Add Sample Set 1
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleAddSampleProcesses([
                { id: 'P1', arrivalTime: 0, burstTime: 10, priority: 3 },
                { id: 'P2', arrivalTime: 0, burstTime: 1, priority: 1 },
                { id: 'P3', arrivalTime: 0, burstTime: 2, priority: 4 },
                { id: 'P4', arrivalTime: 0, burstTime: 1, priority: 5 },
                { id: 'P5', arrivalTime: 0, burstTime: 5, priority: 2 }
              ])}
              className="text-xs"
            >
              Add Sample Set 2
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleAddSampleProcesses([
                { id: 'P1', arrivalTime: 0, burstTime: 5, priority: 2 },
                { id: 'P2', arrivalTime: 1, burstTime: 3, priority: 1 },
                { id: 'P3', arrivalTime: 2, burstTime: 8, priority: 3 }
              ], true)}
              className="text-xs border-orange-200 text-orange-600 hover:bg-orange-50"
            >
              Replace with Set 1
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleAddSampleProcesses([
                { id: 'P1', arrivalTime: 0, burstTime: 10, priority: 3 },
                { id: 'P2', arrivalTime: 0, burstTime: 1, priority: 1 },
                { id: 'P3', arrivalTime: 0, burstTime: 2, priority: 4 },
                { id: 'P4', arrivalTime: 0, burstTime: 1, priority: 5 },
                { id: 'P5', arrivalTime: 0, burstTime: 5, priority: 2 }
              ], true)}
              className="text-xs border-orange-200 text-orange-600 hover:bg-orange-50"
            >
              Replace with Set 2
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            <span className="font-medium">Add:</span> Appends to existing processes (skips duplicates) • 
            <span className="font-medium">Replace:</span> Clears all processes first
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProcessInputForm;