import React, { useState } from 'react';
import { Button } from '../../../components/ui';

const LiveStreamForm = ({ onSubmit, isLoading, bookingId, initialData }) => {
    const [formData, setFormData] = useState(initialData || {
        streamUrl: '',
        platform: 'YOUTUBE',
        status: 'SCHEDULED',
        description: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(bookingId, formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Stream URL</label>
                <input
                    type="url"
                    value={formData.streamUrl}
                    onChange={e => setFormData({ ...formData, streamUrl: e.target.value })}
                    className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-red-500 outline-none"
                    placeholder="https://youtube.com/live/..."
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Platform</label>
                <select
                    value={formData.platform}
                    onChange={e => setFormData({ ...formData, platform: e.target.value })}
                    className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-red-500 outline-none"
                >
                    <option value="YOUTUBE">YouTube Live</option>
                    <option value="FACEBOOK">Facebook Live</option>
                    <option value="ZOOM">Zoom</option>
                    <option value="TWITCH">Twitch</option>
                    <option value="INSTAGRAM">Instagram</option>
                    <option value="OTHER">Other</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Status</label>
                <select
                    value={formData.status}
                    onChange={e => setFormData({ ...formData, status: e.target.value })}
                    className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-red-500 outline-none"
                >
                    <option value="SCHEDULED">Scheduled</option>
                    <option value="LIVE">🔴 LIVE NOW</option>
                    <option value="ENDED">Ended</option>
                    <option value="CANCELLED">Cancelled</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description (Optional)</label>
                <textarea
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-red-500 outline-none"
                    rows="3"
                    placeholder="Join us for the wedding ceremony..."
                />
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-100">
                <Button type="submit" variant="danger" disabled={isLoading}>
                    {isLoading ? 'Saving...' : 'Save Stream Config'}
                </Button>
            </div>
        </form>
    );
};

export default LiveStreamForm;
