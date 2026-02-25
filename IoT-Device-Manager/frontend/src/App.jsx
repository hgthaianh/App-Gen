import React, { useState, useEffect, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from '@tanstack/react-table';
import axios from 'axios';
import { Activity, Webhook, Loader2, WifiOff, Thermometer, Battery, Shield, Lightbulb } from 'lucide-react';

const API_URL = 'http://localhost:8000/devices';

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDevices = async () => {
    try {
      const res = await axios.get(API_URL);
      setData(res.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch devices. Make sure the backend is running.');
    } finally {
      if (loading) setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevices();
    const interval = setInterval(fetchDevices, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleStatus = async (device) => {
    const newStatus = device.status === 'online' ? 'offline' : 'online';
    try {
      await axios.put(`${API_URL}/${device.id}`, {
        ...device,
        status: newStatus,
      });
      // Optimistic update
      setData((prev) =>
        prev.map((d) => (d.id === device.id ? { ...d, status: newStatus } : d))
      );
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'Device ID',
        cell: (info) => (
          <span className="font-mono text-sm text-gray-500">{info.getValue()}</span>
        ),
      },
      {
        accessorKey: 'name',
        header: 'Name',
        cell: (info) => {
          const type = info.row.original.type;
          let Icon = Webhook;
          if (type === 'climate') Icon = Thermometer;
          if (type === 'lighting') Icon = Lightbulb;
          if (type === 'security') Icon = Shield;

          return (
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <Icon size={16} />
              </div>
              <span className="font-medium text-gray-900">{info.getValue()}</span>
            </div>
          );
        },
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => {
          const status = info.getValue();
          return (
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${status === 'online'
                  ? 'bg-green-100 text-green-800'
                  : status === 'offline'
                    ? 'bg-gray-100 text-gray-800'
                    : 'bg-red-100 text-red-800'
                }`}
            >
              {status === 'online' && <span className="w-1.5 h-1.5 mr-1.5 bg-green-500 rounded-full animate-pulse"></span>}
              {status === 'offline' && <span className="w-1.5 h-1.5 mr-1.5 bg-gray-500 rounded-full"></span>}
              {status === 'error' && <span className="w-1.5 h-1.5 mr-1.5 bg-red-500 rounded-full"></span>}
              {status}
            </span>
          );
        },
      },
      {
        accessorKey: 'battery_level',
        header: 'Battery',
        cell: (info) => {
          const val = info.getValue();
          if (val === null) return <span className="text-gray-400">N/A</span>;
          return (
            <div className="flex items-center space-x-2">
              <Battery size={14} className={val < 20 ? 'text-red-500' : 'text-green-500'} />
              <span className="text-sm text-gray-600">{val}%</span>
            </div>
          );
        },
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: (info) => {
          const device = info.row.original;
          return (
            <button
              onClick={() => handleToggleStatus(device)}
              className="text-sm text-blue-600 hover:text-blue-900 font-medium px-3 py-1 rounded transition-colors hover:bg-blue-50"
            >
              Toggle Power
            </button>
          );
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center">
              <Activity className="mr-3 text-blue-600" size={32} />
              IoT Device Manager
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Monitor and control your connected devices in real-time.
            </p>
          </div>
          {loading && (
            <div className="flex items-center text-blue-600">
              <Loader2 className="animate-spin mr-2" size={20} />
              <span className="text-sm font-medium">Connecting...</span>
            </div>
          )}
        </div>

        {error ? (
          <div className="rounded-xl bg-red-50 p-4 flex items-start shadow-sm border border-red-100">
            <WifiOff className="text-red-500 mt-0.5 mr-3" size={20} />
            <div>
              <h3 className="text-sm font-medium text-red-800">Connection Error</h3>
              <p className="mt-1 text-sm text-red-700">{error}</p>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50/50">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <th
                          key={header.id}
                          className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {table.getRowModel().rows.map((row) => (
                    <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">
                      {row.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          className="px-6 py-4 whitespace-nowrap"
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {data.length === 0 && !loading && (
                <div className="text-center py-12">
                  <p className="text-sm text-gray-500">No devices connected.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
