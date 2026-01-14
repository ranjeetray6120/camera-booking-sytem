import React, { useState } from 'react';
import { Button } from '../../../components/ui';

const CreateStudioForm = ({ onSubmit, isLoading }) => {
    const [studioForm, setStudioForm] = useState({
        name: '',
        companyCode: '',
        adminName: '',
        adminEmail: '',
        adminPassword: '',
        adminMobile: ''
    });

    const handleInputChange = (e) => {
        setStudioForm({
            ...studioForm,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(studioForm, () => {
            // Reset form on success if needed, though parent might close modal
            setStudioForm({
                name: '',
                companyCode: '',
                adminName: '',
                adminEmail: '',
                adminPassword: '',
                adminMobile: ''
            });
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Studio Name</label>
                    <input
                        name="name"
                        value={studioForm.name}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g. Zen Studios"
                        className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Company Code (Unique)</label>
                    <input
                        name="companyCode"
                        value={studioForm.companyCode}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g. zen_studios"
                        className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    />
                    <p className="text-xs text-gray-400 mt-1">Used for database name & WebRTC rooms.</p>
                </div>
            </div>

            <div className="bg-gray-50 p-6 rounded border border-gray-200">
                <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-4">Initial Admin Setup</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <label className="block text-sm font-bold text-gray-700 mb-2">Admin Name</label>
                        <input
                            name="adminName"
                            value={studioForm.adminName}
                            onChange={handleInputChange}
                            required
                            className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Admin Email</label>
                        <input
                            name="adminEmail"
                            type="email"
                            value={studioForm.adminEmail}
                            onChange={handleInputChange}
                            required
                            className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Admin Mobile</label>
                        <input
                            name="adminMobile"
                            type="text"
                            value={studioForm.adminMobile}
                            onChange={handleInputChange}
                            required
                            placeholder="9886543210"
                            className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                        />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-sm font-bold text-gray-700 mb-2">Default Password</label>
                        <input
                            name="adminPassword"
                            type="password"
                            value={studioForm.adminPassword}
                            onChange={handleInputChange}
                            required
                            className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-end space-x-4 pt-4 border-t border-gray-100">
                {/* Cancel button is handled by the parent Modal usually, but we can emit an event if needed 
                     or strict form only behavior */}
                <Button
                    type="submit"
                    variant="primary"
                    disabled={isLoading}
                    className="min-w-[150px] w-full"
                >
                    {isLoading ? 'Creating System...' : 'Create Studio'}
                </Button>
            </div>
        </form>
    );
};

export default CreateStudioForm;
