import React, { useState } from 'react';
import { X, MapPin } from 'lucide-react';
import { Item } from '../types';
import { api } from '../lib/api';
import { toast } from 'sonner';

interface ReportFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const ReportForm: React.FC<ReportFormProps> = ({ isOpen, onClose, onSuccess }) => {
  const [type, setType] = useState<'lost' | 'found'>('lost');
  const [loading, setLoading] = useState(false);
  
  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const imageFile = formData.get('image') as File;
    const hasImage = imageFile && imageFile.size > 0;

    const apiFormData = new FormData();
    
    // Append standard fields
    apiFormData.append('title', formData.get('title') as string);
    apiFormData.append('description', formData.get('description') as string);
    apiFormData.append('type', type);
    apiFormData.append('category', (formData.get('category') as string).toLowerCase());
    apiFormData.append('dateOccurred', new Date(formData.get('date') as string).toISOString());
    apiFormData.append('contactMethod', 'in-app');

    // Handle Location
    // We send location[name] so standard body parsers create an object { location: { name: "..." } }
    // This bypasses the need for the server to manually JSON.parse a string field
    const locationName = formData.get('location') as string;
    apiFormData.append('location[name]', locationName);

    // Handle Image
    if (hasImage) {
      apiFormData.append('images', imageFile);
    }

    try {
      // Always use the multipart/form-data endpoint logic
      await api.post('/items', apiFormData);

      toast.success('Item reported successfully!');
      onSuccess();
      onClose();
    } catch (error: any) {
      console.error('Report Error:', error.response?.data || error);
      const errorMessage = error.response?.data?.message || error.response?.data?.error || 'Failed to report item';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">Report an Item</h2>
          <button onClick={onClose} className="rounded-full p-1 hover:bg-gray-100">
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6 flex rounded-lg bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => setType('lost')}
              className={`flex-1 rounded-md py-2 text-sm font-medium transition-all ${
                type === 'lost' 
                  ? 'bg-white text-red-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Lost Something
            </button>
            <button
              type="button"
              onClick={() => setType('found')}
              className={`flex-1 rounded-md py-2 text-sm font-medium transition-all ${
                type === 'found' 
                  ? 'bg-white text-emerald-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Found Something
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">What is it?</label>
              <input 
                name="title"
                required
                placeholder="e.g. Blue Backpack, iPhone 13" 
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Category</label>
                <select 
                  name="category"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Documents">Documents</option>
                  <option value="Books">Books</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Date</label>
                <input 
                  type="date" 
                  name="date"
                  required
                  defaultValue={new Date().toISOString().split('T')[0]}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input 
                  name="location"
                  required
                  placeholder="Where was it lost/found?" 
                  className="w-full rounded-lg border border-gray-300 pl-9 pr-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>
              <textarea 
                name="description"
                rows={3}
                required
                placeholder="Provide details..." 
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Photo (Optional)</label>
              <input 
                type="file" 
                name="image"
                accept="image/*"
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`rounded-lg px-4 py-2 text-sm font-medium text-white shadow-sm disabled:opacity-50 ${
                type === 'lost' ? 'bg-red-600 hover:bg-red-700' : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              {loading ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
