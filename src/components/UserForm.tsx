'use client';

import React, { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  bio: string;
}

const UserForm = (): JSX.Element => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    address: '',
    bio: '',
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const abortController = new AbortController();

    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        signal: abortController.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to create user`);
      }

      await response.json();
      setSuccess(true);

      // Reset form on success
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        bio: '',
      });
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError') {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: keyof FormData, value: string): void => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded p-4">
          <p className="text-red-800">Error: {error}</p>
        </div>
      )}

      {success && (
        <div className="mb-4 bg-green-50 border border-green-200 rounded p-4">
          <p className="text-green-800">User created successfully!</p>
        </div>
      )}

      <div className="mb-4">
        <input
          type="text"
          value={formData.name}
          onChange={(e) => updateField('name', e.target.value)}
          placeholder="Name"
          className="w-full px-4 py-2 border rounded"
          disabled={loading}
        />
      </div>

      <div className="mb-4">
        <input
          type="email"
          value={formData.email}
          onChange={(e) => updateField('email', e.target.value)}
          placeholder="Email"
          className="w-full px-4 py-2 border rounded"
          disabled={loading}
        />
      </div>

      <div className="mb-4">
        <input
          type="tel"
          value={formData.phone}
          onChange={(e) => updateField('phone', e.target.value)}
          placeholder="Phone"
          className="w-full px-4 py-2 border rounded"
          disabled={loading}
        />
      </div>

      <div className="mb-4">
        <textarea
          value={formData.address}
          onChange={(e) => updateField('address', e.target.value)}
          placeholder="Address"
          className="w-full px-4 py-2 border rounded"
          rows={3}
          disabled={loading}
        />
      </div>

      <div className="mb-4">
        <textarea
          value={formData.bio}
          onChange={(e) => updateField('bio', e.target.value)}
          placeholder="Bio"
          className="w-full px-4 py-2 border rounded"
          rows={3}
          disabled={loading}
        />
      </div>

      <button
        type="submit"
        className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        disabled={loading}
      >
        {loading ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
};

export default UserForm;
