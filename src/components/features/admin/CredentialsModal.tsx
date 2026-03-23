import React from 'react';

export function CredentialsModal({ credentials, onClose }: { credentials: any; onClose: () => void }) {
    if (!credentials) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <h2 className="text-xl font-bold mb-4">Doctor Credentials</h2>
                <div className="mb-4">
                    <p><strong>Email:</strong> {credentials.email}</p>
                    <p><strong>Password:</strong> {credentials.password}</p>
                    <p className="text-sm text-red-500 mt-2">Please save these credentials securely. They will not be shown again.</p>
                </div>
                <button
                    onClick={onClose}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                    Close
                </button>
            </div>
        </div>
    );
}
