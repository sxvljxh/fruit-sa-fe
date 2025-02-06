import { useState } from 'react';

const ImportExport = () => {
  const [importFile, setImportFile] = useState(null);
  const [importMessage, setImportMessage] = useState('');
  const [exportMessage, setExportMessage] = useState('');
  const [progress, setProgress] = useState(0);

  const handleImportChange = (e) => {
    setImportFile(e.target.files[0]);
  };

  const handleImport = async () => {
    if (!importFile) {
      setImportMessage('Please select a file to import');
      return;
    }

    const formData = new FormData();
    formData.append('file', importFile);

    const response = await fetch('https://localhost:7168/api/Products/import', {
      method: 'POST',
      body: formData,
    });

    if (response.ok) {
      setImportMessage('Import successful');
    } else {
      const errorData = await response.json();
      setImportMessage(`Import failed: ${errorData.message}`);
    }
  };

  const handleExport = async () => {
    setProgress(0);
    const response = await fetch('https://localhost:7168/api/Products/export');
    if (response.ok) {
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Products.xlsx';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setExportMessage('Export successful');
    } else {
      setExportMessage('Export failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-5">Import/Export Products</h2>
      <div className="mb-4">
        <label className="block text-gray-700">Import Products</label>
        <input type="file" onChange={handleImportChange} className="w-full px-3 py-2 border rounded" />
        <button onClick={handleImport} className="w-full bg-blue-500 text-white py-2 rounded mt-2">
          Import
        </button>
        {importMessage && <p className="mt-4 text-red-500">{importMessage}</p>}
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Export Products</label>
        <button onClick={handleExport} className="w-full bg-blue-500 text-white py-2 rounded">
          Export
        </button>
        {exportMessage && <p className="mt-4 text-green-500">{exportMessage}</p>}
      </div>
      {progress > 0 && (
        <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
          <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
      )}
    </div>
  );
};

export default ImportExport;
