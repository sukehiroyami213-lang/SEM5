import React, { useState, useCallback, useEffect } from 'react';
import ProcessInputForm from './components/ProcessInputForm';
import GanttChart from './components/GanttChart';
import ResultsTable from './components/ResultsTable';
import SimulationControls from './components/SimulationControls';
import ThemeToggle from '../../components/ui/ThemeToggle';
import Header from '../../components/ui/Header';

const CPUSchedulingSimulator = () => {
  const [processes, setProcesses] = useState([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('fcfs');
  const [timeQuantum, setTimeQuantum] = useState(2);
  const [schedule, setSchedule] = useState([]);
  const [results, setResults] = useState([]);
  const [averageWaitingTime, setAverageWaitingTime] = useState(0);
  const [averageTurnaroundTime, setAverageTurnaroundTime] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  // Scheduling Algorithms
  const fcfsScheduling = (processes) => {
    const sortedProcesses = [...processes]?.sort((a, b) => a?.arrivalTime - b?.arrivalTime);
    const schedule = [];
    const results = [];
    let currentTime = 0;

    sortedProcesses?.forEach(process => {
      const startTime = Math.max(currentTime, process.arrivalTime);
      const endTime = startTime + process.burstTime;
      
      schedule?.push({
        processId: process.id,
        startTime,
        endTime
      });

      const completionTime = endTime;
      const turnaroundTime = completionTime - process.arrivalTime;
      const waitingTime = turnaroundTime - process.burstTime;

      results?.push({
        processId: process.id,
        arrivalTime: process.arrivalTime,
        burstTime: process.burstTime,
        completionTime,
        turnaroundTime,
        waitingTime
      });

      currentTime = endTime;
    });

    return { schedule, results };
  };

  const sjfScheduling = (processes) => {
    const processQueue = [...processes];
    const schedule = [];
    const results = [];
    let currentTime = 0;

    while (processQueue?.length > 0) {
      const availableProcesses = processQueue?.filter(p => p?.arrivalTime <= currentTime);
      
      if (availableProcesses?.length === 0) {
        currentTime = Math.min(...processQueue?.map(p => p?.arrivalTime));
        continue;
      }

      const shortestJob = availableProcesses?.reduce((shortest, current) => 
        current?.burstTime < shortest?.burstTime ? current : shortest
      );

      const startTime = currentTime;
      const endTime = startTime + shortestJob?.burstTime;

      schedule?.push({
        processId: shortestJob?.id,
        startTime,
        endTime
      });

      const completionTime = endTime;
      const turnaroundTime = completionTime - shortestJob?.arrivalTime;
      const waitingTime = turnaroundTime - shortestJob?.burstTime;

      results?.push({
        processId: shortestJob?.id,
        arrivalTime: shortestJob?.arrivalTime,
        burstTime: shortestJob?.burstTime,
        completionTime,
        turnaroundTime,
        waitingTime
      });

      currentTime = endTime;
      processQueue?.splice(processQueue?.indexOf(shortestJob), 1);
    }

    return { schedule, results };
  };

  const roundRobinScheduling = (processes, quantum) => {
    const processQueue = [...processes]?.sort((a, b) => a?.arrivalTime - b?.arrivalTime);
    const schedule = [];
    const results = [];
    const remainingTime = {};
    let currentTime = 0;
    let queue = [];

    // Initialize remaining times
    processQueue?.forEach(p => {
      remainingTime[p.id] = p?.burstTime;
    });

    let processIndex = 0;
    
    while (Object.values(remainingTime)?.some(time => time > 0)) {
      // Add newly arrived processes to queue
      while (processIndex < processQueue?.length && processQueue?.[processIndex]?.arrivalTime <= currentTime) {
        queue?.push(processQueue?.[processIndex]);
        processIndex++;
      }

      if (queue?.length === 0) {
        currentTime = processQueue?.[processIndex]?.arrivalTime || currentTime + 1;
        continue;
      }

      const currentProcess = queue?.shift();
      const executionTime = Math.min(remainingTime?.[currentProcess?.id], quantum);
      
      schedule?.push({
        processId: currentProcess?.id,
        startTime: currentTime,
        endTime: currentTime + executionTime
      });

      currentTime += executionTime;
      remainingTime[currentProcess.id] -= executionTime;

      // Add newly arrived processes
      while (processIndex < processQueue?.length && processQueue?.[processIndex]?.arrivalTime <= currentTime) {
        queue?.push(processQueue?.[processIndex]);
        processIndex++;
      }

      if (remainingTime?.[currentProcess?.id] > 0) {
        queue?.push(currentProcess);
      } else {
        // Process completed
        const completionTime = currentTime;
        const turnaroundTime = completionTime - currentProcess?.arrivalTime;
        const waitingTime = turnaroundTime - currentProcess?.burstTime;

        results?.push({
          processId: currentProcess?.id,
          arrivalTime: currentProcess?.arrivalTime,
          burstTime: currentProcess?.burstTime,
          completionTime,
          turnaroundTime,
          waitingTime
        });
      }
    }

    return { schedule, results };
  };

  const priorityScheduling = (processes) => {
    const processQueue = [...processes];
    const schedule = [];
    const results = [];
    let currentTime = 0;

    while (processQueue?.length > 0) {
      const availableProcesses = processQueue?.filter(p => p?.arrivalTime <= currentTime);
      
      if (availableProcesses?.length === 0) {
        currentTime = Math.min(...processQueue?.map(p => p?.arrivalTime));
        continue;
      }

      const highestPriority = availableProcesses?.reduce((highest, current) => 
        current?.priority < highest?.priority ? current : highest
      );

      const startTime = currentTime;
      const endTime = startTime + highestPriority?.burstTime;

      schedule?.push({
        processId: highestPriority?.id,
        startTime,
        endTime
      });

      const completionTime = endTime;
      const turnaroundTime = completionTime - highestPriority?.arrivalTime;
      const waitingTime = turnaroundTime - highestPriority?.burstTime;

      results?.push({
        processId: highestPriority?.id,
        arrivalTime: highestPriority?.arrivalTime,
        burstTime: highestPriority?.burstTime,
        completionTime,
        turnaroundTime,
        waitingTime
      });

      currentTime = endTime;
      processQueue?.splice(processQueue?.indexOf(highestPriority), 1);
    }

    return { schedule, results };
  };

  const runSchedulingAlgorithm = useCallback(() => {
    if (processes?.length === 0) return;

    let schedulingResult;

    switch (selectedAlgorithm) {
      case 'fcfs':
        schedulingResult = fcfsScheduling(processes);
        break;
      case 'sjf':
        schedulingResult = sjfScheduling(processes);
        break;
      case 'rr':
        schedulingResult = roundRobinScheduling(processes, timeQuantum);
        break;
      case 'priority':
        schedulingResult = priorityScheduling(processes);
        break;
      default:
        schedulingResult = fcfsScheduling(processes);
    }

    const { schedule: newSchedule, results: newResults } = schedulingResult;
    
    setSchedule(newSchedule);
    setResults(newResults);

    // Calculate averages
    const avgWaiting = newResults?.reduce((sum, r) => sum + r?.waitingTime, 0) / newResults?.length;
    const avgTurnaround = newResults?.reduce((sum, r) => sum + r?.turnaroundTime, 0) / newResults?.length;
    
    setAverageWaitingTime(avgWaiting);
    setAverageTurnaroundTime(avgTurnaround);
  }, [processes, selectedAlgorithm, timeQuantum]);

  const handleAddProcess = (process) => {
    setProcesses(prev => [...prev, process]);
  };

  const handleRemoveProcess = (index) => {
    setProcesses(prev => prev?.filter((_, i) => i !== index));
    // Clear results when processes are modified
    setSchedule([]);
    setResults([]);
    setAverageWaitingTime(0);
    setAverageTurnaroundTime(0);
    setCurrentStep(0);
  };

  const handleClearAllProcesses = () => {
    setProcesses([]);
    setSchedule([]);
    setResults([]);
    setAverageWaitingTime(0);
    setAverageTurnaroundTime(0);
    setIsAnimating(false);
    setCurrentStep(0);
  };

  const handleStartSimulation = () => {
    setIsSimulating(true);
    runSchedulingAlgorithm();
    setTimeout(() => setIsSimulating(false), 1000);
  };

  const handleStepThrough = () => {
    runSchedulingAlgorithm();
    setIsAnimating(true);
    setCurrentStep(0);
  };

  const handleReset = () => {
    setSchedule([]);
    setResults([]);
    setAverageWaitingTime(0);
    setAverageTurnaroundTime(0);
    setIsAnimating(false);
    setCurrentStep(0);
    // Don't clear processes - only clear simulation results
  };

  const handleExport = async () => {
    const exportData = {
      timestamp: new Date()?.toISOString(),
      algorithm: selectedAlgorithm,
      timeQuantum: selectedAlgorithm === 'rr' ? timeQuantum : null,
      processes,
      schedule,
      results,
      averageWaitingTime,
      averageTurnaroundTime
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `cpu-scheduling-results-${selectedAlgorithm}-${Date.now()}.json`;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Auto-run simulation when processes or algorithm changes
  useEffect(() => {
    if (processes?.length > 0 && !isAnimating) {
      runSchedulingAlgorithm();
    }
  }, [processes, selectedAlgorithm, timeQuantum, runSchedulingAlgorithm, isAnimating]);

  const canSimulate = processes?.length > 0;
  const hasResults = results?.length > 0;

  return (
    <div className="min-h-screen bg-background">
      {/* <Header />
      <ThemeToggle /> */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            CPU Scheduling Simulator
          </h1>
          <p className="text-muted-foreground">
            Interactive visualization and analysis of CPU process scheduling algorithms
          </p>
        </div>

        {/* Simulation Controls */}
        <SimulationControls
          onStartSimulation={handleStartSimulation}
          onStepThrough={handleStepThrough}
          onReset={handleReset}
          onExport={handleExport}
          isSimulating={isSimulating}
          canSimulate={canSimulate}
          hasResults={hasResults}
          className="mb-8"
        />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Panel - Process Input */}
          <div className="xl:col-span-1">
            <ProcessInputForm
              processes={processes}
              onAddProcess={handleAddProcess}
              onRemoveProcess={handleRemoveProcess}
              onClearAllProcesses={handleClearAllProcesses}
              selectedAlgorithm={selectedAlgorithm}
              onAlgorithmChange={setSelectedAlgorithm}
              timeQuantum={timeQuantum}
              onTimeQuantumChange={setTimeQuantum}
            />
          </div>

          {/* Center and Right Panels - Gantt Chart and Results */}
          <div className="xl:col-span-2 space-y-8">
            {/* Gantt Chart */}
            <GanttChart
              schedule={schedule}
              isAnimating={isAnimating}
              currentStep={currentStep}
              onStepChange={setCurrentStep}
            />

            {/* Results Table */}
            <ResultsTable
              results={results}
              averageWaitingTime={averageWaitingTime}
              averageTurnaroundTime={averageTurnaroundTime}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date()?.getFullYear()} ProcessScheduler - Educational CPU Scheduling Simulator
          </p>
        </footer>
      </div>
    </div>
  );
};

export default CPUSchedulingSimulator;