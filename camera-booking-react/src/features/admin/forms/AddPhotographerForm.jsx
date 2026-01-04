import React, { useState } from 'react';
import { Button } from '../../../components/ui';

const AddPhotographerForm = ({ onSubmit, isLoading, initialData }) => {
    const [newPhotographer, setNewPhotographer] = useState(initialData || { name: '', mobile: '', email: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(newPhotographer, () => {
            if (!initialData) {
                setNewPhotographer({ name: '', mobile: '', email: '' });
            }
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                <input
                    value={newPhotographer.name}
                    onChange={e => setNewPhotographer({ ...newPhotographer, name: e.target.value })}
                    className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                    required
                />
            </div>
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Mobile</label>
                <input
                    value={newPhotographer.mobile}
                    onChange={e => setNewPhotographer({ ...newPhotographer, mobile: e.target.value })}
                    className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                    required
                />
            </div>
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email (Optional)</label>
                <input
                    type="email"
                    value={newPhotographer.email}
                    onChange={e => setNewPhotographer({ ...newPhotographer, email: e.target.value })}
                    className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                />
            </div>
            <div className="flex justify-end pt-4 border-t border-gray-100">
                <Button type="submit" variant="primary" disabled={isLoading}>
                    {isLoading ? (initialData ? 'Updating...' : 'Adding...') : (initialData ? 'Update Photographer' : 'Add Photographer')}
                </Button>
            </div>
        </form>
    );
};

export default AddPhotographerForm;
