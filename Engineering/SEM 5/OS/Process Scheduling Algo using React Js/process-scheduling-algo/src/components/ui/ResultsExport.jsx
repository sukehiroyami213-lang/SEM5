import React, { useState } from 'react';
import Button from './Button';
import Select from './Select';
import Icon from '../AppIcon';

const ResultsExport = ({ 
  results = null,
  algorithmName = '',
  processes = [],
  onExport = () => {},
  className = ""
}) => {
  const [exportFormat, setExportFormat] = useState('json');
  const [isExporting, setIsExporting] = useState(false);

  const exportOptions = [
    {
      value: 'json',
      label: 'JSON Format',
      description: 'Machine-readable data format'
    },
    {
      value: 'csv',
      label: 'CSV Format',
      description: 'Spreadsheet-compatible format'
    },
    {
      value: 'txt',
      label: 'Text Report',
      description: 'Human-readable summary report'
    },
    {
      value: 'pdf',
      label: 'PDF Report',
      description: 'Formatted document with charts'
    }
  ];

  const handleExport = async () => {
    if (!results) return;
    
    setIsExporting(true);
    
    try {
      const exportData = {
        timestamp: new Date()?.toISOString(),
        algorithm: algorithmName,
        processes: processes,
        results: results,
        format: exportFormat
      };
      
      await onExport(exportData, exportFormat);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const getFormatIcon = (format) => {
    const iconMap = {
      'json': 'Code',
      'csv': 'Table',
      'txt': 'FileText',
      'pdf': 'File'
    };
    return iconMap?.[format] || 'Download';
  };

  const hasResults = results && Object.keys(results)?.length > 0;

  return (
    <div className={`bg-card border border-border rounded-lg p-4 shadow-educational ${className}`}>
      <div className="flex items-center space-x-2 mb-4">
        <Icon 
          name="Download" 
          size={20} 
          color="var(--color-primary)"
          strokeWidth={2}
        />
        <h3 className="text-sm font-medium text-foreground">
          Export Results
        </h3>
      </div>
      {!hasResults ? (
        <div className="text-center py-6">
          <Icon 
            name="FileX" 
            size={32} 
            color="var(--color-muted-foreground)"
            strokeWidth={1.5}
            className="mx-auto mb-2"
          />
          <p className="text-sm text-muted-foreground">
            No simulation results available
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Run a simulation to generate exportable data
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Format Selection */}
          <Select
            label="Export Format"
            description="Choose the format for your exported data"
            options={exportOptions}
            value={exportFormat}
            onChange={setExportFormat}
            className="w-full"
          />

          {/* Format Preview */}
          <div className="p-3 bg-muted/30 border border-border rounded-md">
            <div className="flex items-center space-x-2 mb-2">
              <Icon 
                name={getFormatIcon(exportFormat)} 
                size={16} 
                color="var(--color-primary)"
                strokeWidth={2}
              />
              <span className="text-sm font-medium text-foreground">
                {exportOptions?.find(opt => opt?.value === exportFormat)?.label}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {exportOptions?.find(opt => opt?.value === exportFormat)?.description}
            </p>
          </div>

          {/* Export Button */}
          <Button
            variant="default"
            onClick={handleExport}
            loading={isExporting}
            disabled={!hasResults}
            className="w-full"
            iconName="Download"
            iconPosition="left"
            iconSize={16}
          >
            {isExporting ? 'Exporting...' : 'Export Results'}
          </Button>

          {/* Quick Export Options */}
          <div className="pt-4 border-t border-border">
            <p className="text-xs font-medium text-muted-foreground mb-3">
              Quick Export
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setExportFormat('csv');
                  setTimeout(handleExport, 100);
                }}
                className="text-xs"
                iconName="Table"
                iconSize={14}
              >
                CSV
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setExportFormat('json');
                  setTimeout(handleExport, 100);
                }}
                className="text-xs"
                iconName="Code"
                iconSize={14}
              >
                JSON
              </Button>
            </div>
          </div>

          {/* Results Summary */}
          {results && (
            <div className="pt-4 border-t border-border">
              <p className="text-xs font-medium text-muted-foreground mb-2">
                Results Summary
              </p>
              <div className="space-y-1 text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span>Algorithm:</span>
                  <span className="font-mono text-foreground">{algorithmName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Processes:</span>
                  <span className="font-mono text-foreground">{processes?.length}</span>
                </div>
                {results?.averageWaitingTime && (
                  <div className="flex justify-between">
                    <span>Avg Wait Time:</span>
                    <span className="font-mono text-foreground">
                      {results?.averageWaitingTime?.toFixed(2)}ms
                    </span>
                  </div>
                )}
                {results?.averageTurnaroundTime && (
                  <div className="flex justify-between">
                    <span>Avg Turnaround:</span>
                    <span className="font-mono text-foreground">
                      {results?.averageTurnaroundTime?.toFixed(2)}ms
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResultsExport;