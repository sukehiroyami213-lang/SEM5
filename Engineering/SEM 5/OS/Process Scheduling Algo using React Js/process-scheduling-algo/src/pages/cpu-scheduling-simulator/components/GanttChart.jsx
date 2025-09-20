// import React, { useState, useEffect } from 'react';
// import Icon from '../../../components/AppIcon';

// const GanttChart = ({ 
//   schedule = [], 
//   isAnimating = false, 
//   currentStep = 0, 
//   onStepChange = () => {},
//   className = ""
// }) => {
//   const [hoveredBlock, setHoveredBlock] = useState(null);
//   const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

//   const getProcessColor = (processId) => {
//     const colors = {
//       'P1': 'bg-blue-500',
//       'P2': 'bg-green-500', 
//       'P3': 'bg-yellow-500',
//       'P4': 'bg-purple-500',
//       'P5': 'bg-pink-500',
//       'P6': 'bg-indigo-500',
//       'P7': 'bg-red-500',
//       'P8': 'bg-teal-500'
//     };
    
//     // Generate color based on process ID if not in predefined colors
//     if (!colors?.[processId]) {
//       const hash = processId?.split('')?.reduce((a, b) => {
//         a = ((a << 5) - a) + b?.charCodeAt(0);
//         return a & a;
//       }, 0);
//       const colorIndex = Math.abs(hash) % 8;
//       const colorList = Object.values(colors);
//       return colorList?.[colorIndex];
//     }
    
//     return colors?.[processId];
//   };

//   const handleMouseEnter = (block, event) => {
//     setHoveredBlock(block);
//     setTooltipPosition({
//       x: event?.clientX,
//       y: event?.clientY
//     });
//   };

//   const handleMouseLeave = () => {
//     setHoveredBlock(null);
//   };

//   const handleMouseMove = (event) => {
//     if (hoveredBlock) {
//       setTooltipPosition({
//         x: event?.clientX,
//         y: event?.clientY
//       });
//     }
//   };

//   const maxTime = schedule?.length > 0 ? Math.max(...schedule?.map(block => block?.endTime)) : 0;
//   const visibleSchedule = isAnimating ? schedule?.slice(0, currentStep + 1) : schedule;

//   if (schedule?.length === 0) {
//     return (
//       <div className={`bg-card border border-border rounded-lg p-6 shadow-educational ${className}`}>
//         <div className="flex items-center space-x-2 mb-4">
//           <Icon 
//             name="BarChart3" 
//             size={20} 
//             color="var(--color-primary)"
//             strokeWidth={2}
//           />
//           <h2 className="text-lg font-semibold text-foreground">
//             Gantt Chart
//           </h2>
//         </div>
        
//         <div className="text-center py-12">
//           <Icon 
//             name="BarChart3" 
//             size={48} 
//             color="var(--color-muted-foreground)"
//             strokeWidth={1.5}
//             className="mx-auto mb-4 opacity-50"
//           />
//           <p className="text-muted-foreground mb-2">No simulation results</p>
//           <p className="text-sm text-muted-foreground">
//             Add processes and start simulation to view Gantt chart
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`bg-card border border-border rounded-lg p-6 shadow-educational ${className}`}>
//       <div className="flex items-center justify-between mb-6">
//         <div className="flex items-center space-x-2">
//           <Icon 
//             name="BarChart3" 
//             size={20} 
//             color="var(--color-primary)"
//             strokeWidth={2}
//           />
//           <h2 className="text-lg font-semibold text-foreground">
//             Gantt Chart
//           </h2>
//         </div>
        
//         {isAnimating && (
//           <div className="flex items-center space-x-2 text-sm text-muted-foreground">
//             <Icon name="Play" size={16} />
//             <span>Step {currentStep + 1} of {schedule?.length}</span>
//           </div>
//         )}
//       </div>
//       {/* Timeline */}
//       <div className="mb-4">
//         <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
//           <span>Time</span>
//           <span>0 - {maxTime} units</span>
//         </div>
        
//         {/* Time scale */}
//         <div className="relative h-6 bg-muted/30 rounded border border-border mb-2">
//           {Array.from({ length: maxTime + 1 }, (_, i) => (
//             <div
//               key={i}
//               className="absolute top-0 bottom-0 border-l border-border/50"
//               style={{ left: `${(i / maxTime) * 100}%` }}
//             >
//               <span className="absolute -bottom-5 -translate-x-1/2 text-xs text-muted-foreground">
//                 {i}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>
//       {/* Gantt Chart Blocks */}
//       <div className="relative" >
//         <div 
//           className="flex h-16 bg-muted/20 rounded border border-border overflow-hidden"
//           onMouseMove={handleMouseMove}
//         >
//           {visibleSchedule?.map((block, index) => {
//             const width = ((block?.endTime - block?.startTime) / maxTime) * 100;
//             const left = (block?.startTime / maxTime) * 100;
            
//             return (
//               <div
//                 key={`${block?.processId}-${index}`}
//                 className={`absolute top-0 bottom-0 ${getProcessColor(block?.processId)} 
//                   border-r border-white/20 cursor-pointer transition-all duration-300 
//                   hover:brightness-110 flex items-center justify-center`}
//                 style={{
//                   left: `${left}%`,
//                   width: `${width}%`,
//                   opacity: isAnimating && index === currentStep ? 0.8 : 1,
//                   transform: isAnimating && index === currentStep ? 'scale(1.02)' : 'scale(1)'
//                 }}
//                 onMouseEnter={(e) => handleMouseEnter(block, e)}
//                 onMouseLeave={handleMouseLeave}
//               >
//                 <span className="text-white font-medium text-sm drop-shadow-sm">
//                   {block?.processId}
//                 </span>
//               </div>
//             );
//           })}
//         </div>

//         {/* Process Legend */}
//         <div className="mt-4 flex flex-wrap gap-3">
//           {[...new Set(schedule.map(block => block.processId))]?.map(processId => (
//             <div key={processId} className="flex items-center space-x-2">
//               <div className={`w-4 h-4 rounded ${getProcessColor(processId)}`} />
//               <span className="text-sm text-foreground font-medium">{processId}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//       {/* Tooltip */}
//       {hoveredBlock && (
//         <div
//           className="fixed z-50 bg-popover border border-border rounded-lg p-3 shadow-educational-lg pointer-events-none"
//           style={{
//             left: tooltipPosition?.x + 10,
//             top: tooltipPosition?.y - 10,
//             transform: 'translateY(-100%)'
//           }}
//         >
//           <div className="space-y-1 text-sm">
//             <div className="font-medium text-foreground">
//               Process: {hoveredBlock?.processId}
//             </div>
//             <div className="text-muted-foreground">
//               Start Time: {hoveredBlock?.startTime}
//             </div>
//             <div className="text-muted-foreground">
//               End Time: {hoveredBlock?.endTime}
//             </div>
//             <div className="text-muted-foreground">
//               Duration: {hoveredBlock?.endTime - hoveredBlock?.startTime} units
//             </div>
//           </div>
//         </div>
//       )}
//       {/* Animation Controls */}
//       {isAnimating && (
//         <div className="mt-6 pt-4 border-t border-border">
//           <div className="flex items-center justify-center space-x-2">
//             <button
//               onClick={() => onStepChange(Math.max(0, currentStep - 1))}
//               disabled={currentStep === 0}
//               className="p-2 rounded-md bg-muted hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed transition-educational"
//             >
//               <Icon name="ChevronLeft" size={16} />
//             </button>
            
//             <div className="flex items-center space-x-2 px-4 py-2 bg-muted/50 rounded-md">
//               <Icon name="Play" size={14} />
//               <span className="text-sm font-medium">
//                 {currentStep + 1} / {schedule?.length}
//               </span>
//             </div>
            
//             <button
//               onClick={() => onStepChange(Math.min(schedule?.length - 1, currentStep + 1))}
//               disabled={currentStep === schedule?.length - 1}
//               className="p-2 rounded-md bg-muted hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed transition-educational"
//             >
//               <Icon name="ChevronRight" size={16} />
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default GanttChart;


import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const GanttChart = ({ 
  schedule = [], 
  isAnimating = false, 
  currentStep = 0, 
  onStepChange = () => {},
  className = ""
}) => {
  const [hoveredBlock, setHoveredBlock] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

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
    
    // Generate color based on process ID if not in predefined colors
    if (!colors[processId]) {
      const hash = processId.split('').reduce((a, b) => {
        a = ((a << 5) - a) + b.charCodeAt(0);
        return a & a;
      }, 0);
      const colorIndex = Math.abs(hash) % 8;
      const colorList = Object.values(colors);
      return colorList[colorIndex];
    }
    
    return colors[processId];
  };

  const handleMouseEnter = (block, event) => {
    setHoveredBlock(block);
    setTooltipPosition({
      x: event.clientX,
      y: event.clientY
    });
  };

  const handleMouseLeave = () => {
    setHoveredBlock(null);
  };

  const handleMouseMove = (event) => {
    if (hoveredBlock) {
      setTooltipPosition({
        x: event.clientX,
        y: event.clientY
      });
    }
  };

  const maxTime = schedule.length > 0 ? Math.max(...schedule.map(block => block.endTime)) : 0;
  const visibleSchedule = isAnimating ? schedule.slice(0, currentStep + 1) : schedule;

  if (schedule.length === 0) {
    return (
      <div className={`bg-card border border-border rounded-lg p-6 shadow-educational ${className}`}>
        <div className="flex items-center space-x-2 mb-4">
          <Icon 
            name="BarChart3" 
            size={20} 
            color="var(--color-primary)"
            strokeWidth={2}
          />
          <h2 className="text-lg font-semibold text-foreground">
            Gantt Chart
          </h2>
        </div>
        
        <div className="text-center py-12">
          <Icon 
            name="BarChart3" 
            size={48} 
            color="var(--color-muted-foreground)"
            strokeWidth={1.5}
            className="mx-auto mb-4 opacity-50"
          />
          <p className="text-muted-foreground mb-2">No simulation results</p>
          <p className="text-sm text-muted-foreground">
            Add processes and start simulation to view Gantt chart
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-6 shadow-educational ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon 
            name="BarChart3" 
            size={20} 
            color="var(--color-primary)"
            strokeWidth={2}
          />
          <h2 className="text-lg font-semibold text-foreground">
            Gantt Chart
          </h2>
        </div>
        
        {isAnimating && (
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Play" size={16} />
            <span>Step {currentStep + 1} of {schedule.length}</span>
          </div>
        )}
      </div>
      
      {/* Timeline */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
          <span>Time</span>
          <span>0 - {maxTime} units</span>
        </div>
        
        {/* Time scale - FIXED VERSION */}
        <div className="relative mb-8"> {/* Added margin at bottom to make space for time labels */}
          <div className="h-6 bg-muted/30 rounded border border-border overflow-hidden">
            {Array.from({ length: maxTime + 1 }, (_, i) => (
              <div
                key={i}
                className="absolute top-0 bottom-0 border-l border-border/50"
                style={{ left: `${(i / maxTime) * 100}%` }}
              />
            ))}
          </div>
          
          {/* Time labels positioned below the timeline */}
          <div className="relative h-6 mt-1">
            {Array.from({ length: maxTime + 1 }, (_, i) => (
              <div
                key={i}
                className="absolute -translate-x-1/2 text-xs text-muted-foreground"
                style={{ left: `${(i / maxTime) * 100}%` }}
              >
                {i}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Gantt Chart Blocks */}
      <div className="relative">
        <div 
          className="relative h-16 bg-muted/20 rounded border border-border overflow-hidden"
          onMouseMove={handleMouseMove}
        >
          {visibleSchedule.map((block, index) => {
            const width = ((block.endTime - block.startTime) / maxTime) * 100;
            const left = (block.startTime / maxTime) * 100;
            
            return (
              <div
                key={`${block.processId}-${index}`}
                className={`absolute top-0 bottom-0 ${getProcessColor(block.processId)} 
                  border-r border-white/20 cursor-pointer transition-all duration-300 
                  hover:brightness-110 flex items-center justify-center`}
                style={{
                  left: `${left}%`,
                  width: `${width}%`,
                  opacity: isAnimating && index === currentStep ? 0.8 : 1,
                  transform: isAnimating && index === currentStep ? 'scale(1.02)' : 'scale(1)'
                }}
                onMouseEnter={(e) => handleMouseEnter(block, e)}
                onMouseLeave={handleMouseLeave}
              >
                <span className="text-white font-medium text-sm drop-shadow-sm">
                  {block.processId}
                </span>
              </div>
            );
          })}
        </div>

        {/* Process Legend */}
        <div className="mt-4 flex flex-wrap gap-3">
          {[...new Set(schedule.map(block => block.processId))].map(processId => (
            <div key={processId} className="flex items-center space-x-2">
              <div className={`w-4 h-4 rounded ${getProcessColor(processId)}`} />
              <span className="text-sm text-foreground font-medium">{processId}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Tooltip */}
      {hoveredBlock && (
        <div
          className="fixed z-50 bg-popover border border-border rounded-lg p-3 shadow-educational-lg pointer-events-none"
          style={{
            left: tooltipPosition.x + 10,
            top: tooltipPosition.y - 10,
            transform: 'translateY(-100%)'
          }}
        >
          <div className="space-y-1 text-sm">
            <div className="font-medium text-popover-foreground">
              Process: {hoveredBlock.processId}
            </div>
            <div className="text-muted-foreground">
              Start Time: {hoveredBlock.startTime}
            </div>
            <div className="text-muted-foreground">
              End Time: {hoveredBlock.endTime}
            </div>
            <div className="text-muted-foreground">
              Duration: {hoveredBlock.endTime - hoveredBlock.startTime} units
            </div>
          </div>
        </div>
      )}
      
      {/* Animation Controls */}
      {isAnimating && (
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-center space-x-2">
            <button
              onClick={() => onStepChange(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="p-2 rounded-md bg-muted hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed transition-educational"
            >
              <Icon name="ChevronLeft" size={16} />
            </button>
            
            <div className="flex items-center space-x-2 px-4 py-2 bg-muted/50 rounded-md">
              <Icon name="Play" size={14} />
              <span className="text-sm font-medium text-foreground">
                {currentStep + 1} / {schedule.length}
              </span>
            </div>
            
            <button
              onClick={() => onStepChange(Math.min(schedule.length - 1, currentStep + 1))}
              disabled={currentStep === schedule.length - 1}
              className="p-2 rounded-md bg-muted hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed transition-educational"
            >
              <Icon name="ChevronRight" size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GanttChart;