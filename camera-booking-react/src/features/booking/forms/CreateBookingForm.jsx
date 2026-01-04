import React, { useState } from 'react';
import { Button } from '../../../components/ui';

const CreateBookingForm = ({ onSubmit, isLoading, initialData }) => {
    const [newBooking, setNewBooking] = useState(initialData || {
        customerName: '', customerMobile: '', customerEmail: '',
        eventType: 'WEDDING', bookingDate: '', eventAddress: '', notes: '', source: 'Direct'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(newBooking, () => {
            if (!initialData) {
                setNewBooking({
                    customerName: '', customerMobile: '', customerEmail: '',
                    eventType: 'WEDDING', bookingDate: '', eventAddress: '', notes: '', source: 'Direct'
                });
            }
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Customer Name</label>
                    <input
                        value={newBooking.customerName}
                        onChange={e => setNewBooking({ ...newBooking, customerName: e.target.value })}
                        className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Customer Mobile</label>
                    <input
                        value={newBooking.customerMobile}
                        onChange={e => setNewBooking({ ...newBooking, customerMobile: e.target.value })}
                        className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Customer Email</label>
                    <input
                        type="email"
                        value={newBooking.customerEmail}
                        onChange={e => setNewBooking({ ...newBooking, customerEmail: e.target.value })}
                        className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Event Type</label>
                    <select
                        value={newBooking.eventType}
                        onChange={e => setNewBooking({ ...newBooking, eventType: e.target.value })}
                        className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                        <option value="WEDDING">Wedding</option>
                        <option value="BIRTHDAY">Birthday</option>
                        <option value="CORPORATE">Corporate</option>
                        <option value="PRE_WEDDING">Pre-Wedding</option>
                        <option value="OTHER">Other</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Event Date</label>
                    <input
                        type="date"
                        value={newBooking.bookingDate}
                        onChange={e => setNewBooking({ ...newBooking, bookingDate: e.target.value })}
                        className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Address</label>
                    <input
                        value={newBooking.eventAddress}
                        onChange={e => setNewBooking({ ...newBooking, eventAddress: e.target.value })}
                        className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                    />
                </div>
                <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-gray-700 mb-2">Notes</label>
                    <textarea
                        value={newBooking.notes}
                        onChange={e => setNewBooking({ ...newBooking, notes: e.target.value })}
                        className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Additional details..."
                        rows="3"
                    />
                </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-100">
                <Button type="submit" variant="primary" disabled={isLoading}>
                    {isLoading ? (initialData ? 'Updating...' : 'Creating...') : (initialData ? 'Update Booking' : 'Create Booking')}
                </Button>
            </div>
        </form>
    );
};

export default CreateBookingForm;
