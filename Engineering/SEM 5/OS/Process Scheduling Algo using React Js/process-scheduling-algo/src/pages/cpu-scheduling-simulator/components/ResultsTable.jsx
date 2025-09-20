import React from 'react';
import Icon from '../../../components/AppIcon';

const ResultsTable = ({ 
  results = [], 
  averageWaitingTime = 0, 
  averageTurnaroundTime = 0,
  className = ""
}) => {
  const getProcessColor = (processId) => {
    const colors = {
      'P1': 'bg-blue-500',
      'P2': 'bg-green-500', 
      'P3': 'bg-yellow-500',
      'P4': 'bg-purple-500',
      'P5': 'bg-pink-500',
      'P6': 'bg-indigo-500',
      'P7': 'bg-red-500',
      'P8': 'bg-teal-500'
    };
    
    if (!colors?.[processId]) {
      const hash = processId?.split('')?.reduce((a, b) => {
        a = ((a << 5) - a) + b?.charCodeAt(0);
        return a & a;
      }, 0);
      const colorIndex = Math.abs(hash) % 8;
      const colorList = Object.values(colors);
      return colorList?.[colorIndex];
    }
    
    return colors?.[processId];
  };

  if (results?.length === 0) {
    return (
      <div className={`bg-card border border-border rounded-lg p-6 shadow-educational ${className}`}>
        <div className="flex items-center space-x-2 mb-4">
          <Icon 
            name="Table" 
            size={20} 
            color="var(--color-primary)"
            strokeWidth={2}
          />
          <h2 className="text-lg font-semibold text-foreground">
            Results Analysis
          </h2>
        </div>
        
        <div className="text-center py-12">
          <Icon 
            name="Table" 
            size={48} 
            color="var(--color-muted-foreground)"
            strokeWidth={1.5}
            className="mx-auto mb-4 opacity-50"
          />
          <p className="text-muted-foreground mb-2">No results available</p>
          <p className="text-sm text-muted-foreground">
            Run a simulation to see detailed analysis
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-6 shadow-educational ${className}`}>
      <div className="flex items-center space-x-2 mb-6">
        <Icon 
          name="Table" 
          size={20} 
          color="var(--color-primary)"
          strokeWidth={2}
        />
        <h2 className="text-lg font-semibold text-foreground">
          Results Analysis
        </h2>
      </div>
      {/* Results Table */}
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 font-medium text-foreground">Process</th>
              <th className="text-right py-3 px-2 font-medium text-foreground">Arrival</th>
              <th className="text-right py-3 px-2 font-medium text-foreground">Burst</th>
              <th className="text-right py-3 px-2 font-medium text-foreground">Completion</th>
              <th className="text-right py-3 px-2 font-medium text-foreground">Turnaround</th>
              <th className="text-right py-3 px-2 font-medium text-foreground">Waiting</th>
            </tr>
          </thead>
          <tbody>
            {results?.map((result, index) => (
              <tr 
                key={result?.processId} 
                className="border-b border-border/50 hover:bg-muted/30 transition-educational"
              >
                <td className="py-3 px-2">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded ${getProcessColor(result?.processId)}`} />
                    <span className="font-medium text-foreground">{result?.processId}</span>
                  </div>
                </td>
                <td className="text-right py-3 px-2 text-muted-foreground">
                  {result?.arrivalTime}
                </td>
                <td className="text-right py-3 px-2 text-muted-foreground">
                  {result?.burstTime}
                </td>
                <td className="text-right py-3 px-2 text-foreground font-medium">
                  {result?.completionTime}
                </td>
                <td className="text-right py-3 px-2 text-foreground font-medium">
                  {result?.turnaroundTime}
                </td>
                <td className="text-right py-3 px-2 text-foreground font-medium">
                  {result?.waitingTime}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Average Calculations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-muted/30 border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon 
              name="Clock" 
              size={16} 
              color="var(--color-success)"
              strokeWidth={2}
            />
            <h3 className="text-sm font-medium text-foreground">
              Average Waiting Time
            </h3>
          </div>
          <div className="text-2xl font-bold text-success">
            {averageWaitingTime?.toFixed(2)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Time units per process
          </p>
        </div>

        <div className="bg-muted/30 border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon 
              name="Timer" 
              size={16} 
              color="var(--color-accent)"
              strokeWidth={2}
            />
            <h3 className="text-sm font-medium text-foreground">
              Average Turnaround Time
            </h3>
          </div>
          <div className="text-2xl font-bold text-accent">
            {averageTurnaroundTime?.toFixed(2)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Time units per process
          </p>
        </div>
      </div>
      {/* Performance Metrics */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-foreground">Performance Metrics</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div className="flex justify-between items-center p-3 bg-muted/20 rounded-md">
            <span className="text-muted-foreground">Total Processes:</span>
            <span className="font-medium text-foreground">{results?.length}</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-muted/20 rounded-md">
            <span className="text-muted-foreground">Total Time:</span>
            <span className="font-medium text-foreground">
              {results?.length > 0 ? Math.max(...results?.map(r => r?.completionTime)) : 0}
            </span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-muted/20 rounded-md">
            <span className="text-muted-foreground">Efficiency:</span>
            <span className="font-medium text-success">
              {results?.length > 0 ? 
                ((results?.reduce((sum, r) => sum + r?.burstTime, 0) / Math.max(...results?.map(r => r?.completionTime))) * 100)?.toFixed(1) : 0}%
            </span>
          </div>
        </div>
      </div>
      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-muted-foreground">
          <div>
            <strong className="text-foreground">Turnaround Time:</strong> Completion Time - Arrival Time
          </div>
          <div>
            <strong className="text-foreground">Waiting Time:</strong> Turnaround Time - Burst Time
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsTable;