import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Upload, Download, CheckCircle, XCircle, AlertCircle, FileText } from 'lucide-react';

interface ImportResult {
  success: number;
  failed: number;
  total: number;
  errors: Array<{
    line: number;
    error: string;
    data: Record<string, string>;
  }>;
}

export default function ImportAlumni() {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ImportResult | null>(null);

  const handleFileSelect = (selectedFile: File) => {
    if (selectedFile.type !== 'text/csv' && !selectedFile.name.endsWith('.csv')) {
      alert('Please select a CSV file');
      return;
    }
    setFile(selectedFile);
    setResult(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const handleImport = async () => {
    if (!file) return;

    setImporting(true);
    setProgress(0);

    // Simulate import process
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) {
          clearInterval(progressInterval);
          return 95;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    // Simulate API call
    setTimeout(() => {
      clearInterval(progressInterval);
      setProgress(100);
      
      // Simulate results
      const mockResult: ImportResult = {
        success: 47,
        failed: 3,
        total: 50,
        errors: [
          {
            line: 12,
            error: 'Invalid email format',
            data: { name: 'John Doe', email: 'invalid-email', graduationYear: '2020' }
          },
          {
            line: 28,
            error: 'Missing graduation year',
            data: { name: 'Jane Smith', email: 'jane@email.com', graduationYear: '' }
          },
          {
            line: 35,
            error: 'Duplicate email address',
            data: { name: 'Bob Wilson', email: 'existing@email.com', graduationYear: '2019' }
          },
        ]
      };
      
      setResult(mockResult);
      setImporting(false);
    }, 3000);
  };

  const downloadTemplate = () => {
    const template = `name,email,phone,graduationYear,degree,currentCompany,currentPosition
John Doe,john.doe@email.com,+1234567890,2020,Computer Science,Tech Corp,Software Engineer
Jane Smith,jane.smith@email.com,+1234567891,2019,Business Administration,StartupXYZ,Product Manager`;

    const blob = new Blob([template], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'alumni_import_template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Import Alumni</h1>
        <p className="text-gray-600">Bulk import alumni data from CSV files</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle>Upload CSV File</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragOver
                      ? 'border-blue-400 bg-blue-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                >
                  {file ? (
                    <div className="space-y-2">
                      <FileText className="w-12 h-12 text-blue-600 mx-auto" />
                      <p className="text-lg font-medium">{file.name}</p>
                      <p className="text-sm text-gray-500">
                        {(file.size / 1024).toFixed(1)} KB
                      </p>
                      <Button
                        variant="outline"
                        onClick={() => setFile(null)}
                        size="sm"
                      >
                        Remove File
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                      <div>
                        <p className="text-lg font-medium">
                          Drop your CSV file here, or{' '}
                          <label className="text-blue-600 cursor-pointer hover:text-blue-700">
                            browse
                            <input
                              type="file"
                              accept=".csv"
                              className="hidden"
                              onChange={(e) => {
                                if (e.target.files?.[0]) {
                                  handleFileSelect(e.target.files[0]);
                                }
                              }}
                            />
                          </label>
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          Only CSV files are supported
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {importing && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Importing...</span>
                      <span className="text-sm text-gray-500">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    onClick={handleImport}
                    disabled={!file || importing}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {importing ? 'Importing...' : 'Start Import'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={downloadTemplate}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Template
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {result && (
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Import Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                      <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-green-900">
                        {result.success}
                      </div>
                      <div className="text-sm text-green-700">Successful</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
                      <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-red-900">
                        {result.failed}
                      </div>
                      <div className="text-sm text-red-700">Failed</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <FileText className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-900">
                        {result.total}
                      </div>
                      <div className="text-sm text-gray-700">Total</div>
                    </div>
                  </div>

                  {result.errors.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-3">Import Errors</h4>
                      <div className="space-y-2">
                        {result.errors.map((error, index) => (
                          <Alert key={index} variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>
                              <strong>Line {error.line}:</strong> {error.error}
                              <div className="text-xs mt-1 text-gray-600">
                                Data: {Object.entries(error.data).map(([key, value]) => 
                                  `${key}: ${value || 'empty'}`
                                ).join(', ')}
                              </div>
                            </AlertDescription>
                          </Alert>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Import Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Required Columns</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• <code>name</code> - Full name of the alumni</li>
                <li>• <code>email</code> - Email address (must be unique)</li>
                <li>• <code>graduationYear</code> - Year of graduation</li>
                <li>• <code>degree</code> - Degree program</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">Optional Columns</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• <code>phone</code> - Phone number</li>
                <li>• <code>currentCompany</code> - Current employer</li>
                <li>• <code>currentPosition</code> - Current job title</li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium mb-2">Data Validation</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Email addresses must be valid format</li>
                <li>• Graduation year must be numeric</li>
                <li>• Duplicate emails will be rejected</li>
                <li>• Empty required fields will cause errors</li>
              </ul>
            </div>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Download the template file to ensure your data is in the correct format.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}