'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { useAuthStore } from '@/lib/store';
import { Room } from '@/types';

type RoomForm = {
  name: string;
  description: string;
  image: string;
  category: Room['category'];
  price: string;
  rating: string;
  maxGuests: string;
  amenities: string;
};

const emptyForm: RoomForm = {
  name: '',
  description: '',
  image: '',
  category: 'deluxe',
  price: '',
  rating: '4.5',
  maxGuests: '2',
  amenities: '',
};

export default function AdminPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState<RoomForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const title = useMemo(() => (editingId ? 'Update Hotel' : 'Add New Hotel'), [editingId]);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('/api/admin/rooms');
      if (!response.ok) {
        throw new Error('Failed to load rooms');
      }
      const data = await response.json();
      setRooms(data.rooms ?? []);
    } catch {
      setError('Could not load admin rooms data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    if (user?.role !== 'admin') {
      router.push('/dashboard');
      return;
    }
    fetchRooms();
  }, [isAuthenticated, user, router]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const submitRoom = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      name: form.name,
      description: form.description,
      image: form.image,
      category: form.category,
      price: Number(form.price),
      rating: Number(form.rating),
      maxGuests: Number(form.maxGuests),
      amenities: form.amenities
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    };

    try {
      const url = editingId ? `/api/admin/rooms/${editingId}` : '/api/admin/rooms';
      const method = editingId ? 'PATCH' : 'POST';
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Save failed');
      }

      await fetchRooms();
      resetForm();
    } catch {
      setError('Could not save room. Check fields and try again.');
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (room: Room) => {
    setEditingId(room.id);
    setForm({
      name: room.name,
      description: room.description,
      image: room.image,
      category: room.category,
      price: String(room.price),
      rating: String(room.rating),
      maxGuests: String(room.maxGuests),
      amenities: room.amenities.join(', '),
    });
  };

  const removeRoom = async (roomId: string) => {
    try {
      const response = await fetch(`/api/admin/rooms/${roomId}`, { method: 'DELETE' });
      if (!response.ok) {
        throw new Error('Delete failed');
      }
      await fetchRooms();
      if (editingId === roomId) {
        resetForm();
      }
    } catch {
      setError('Could not delete room.');
    }
  };

  if (!isAuthenticated || user?.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-midnight-900 dark:text-sand-50 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-midnight-600 dark:text-sand-300">
            Manage hotels, inventory, and listing details.
          </p>
        </div>

        <Card className="p-6">
          <h2 className="font-display text-2xl font-bold text-midnight-900 dark:text-sand-50 mb-4">
            {title}
          </h2>
          <form onSubmit={submitRoom} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Hotel Name"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                required
              />
              <Input
                label="Image URL"
                value={form.image}
                onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                required
              />
              <Input
                label="Price Per Night"
                type="number"
                value={form.price}
                onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
                required
              />
              <Input
                label="Rating (0-5)"
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={form.rating}
                onChange={(e) => setForm((prev) => ({ ...prev, rating: e.target.value }))}
                required
              />
              <Input
                label="Max Guests"
                type="number"
                min="1"
                value={form.maxGuests}
                onChange={(e) => setForm((prev) => ({ ...prev, maxGuests: e.target.value }))}
                required
              />
              <div className="space-y-2">
                <label className="block text-sm font-medium text-midnight-900 dark:text-sand-100">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      category: e.target.value as Room['category'],
                    }))
                  }
                  className="w-full px-4 py-3.5 rounded-lg bg-white/50 dark:bg-midnight-900/30 border-2 border-sand-200 dark:border-midnight-700 text-midnight-900 dark:text-sand-50"
                >
                  <option value="deluxe">Deluxe</option>
                  <option value="suite">Suite</option>
                  <option value="presidential">Presidential</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-midnight-900 dark:text-sand-100">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                rows={3}
                className="w-full px-4 py-3.5 rounded-lg bg-white/50 dark:bg-midnight-900/30 border-2 border-sand-200 dark:border-midnight-700 text-midnight-900 dark:text-sand-50"
                required
              />
            </div>

            <Input
              label="Amenities (comma separated)"
              value={form.amenities}
              onChange={(e) => setForm((prev) => ({ ...prev, amenities: e.target.value }))}
              required
            />

            <div className="flex items-center gap-3">
              <Button type="submit" loading={saving}>
                {editingId ? 'Update Hotel' : 'Add Hotel'}
              </Button>
              {editingId && (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel Edit
                </Button>
              )}
            </div>
          </form>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-2xl font-bold text-midnight-900 dark:text-sand-50">
              Hotel Inventory
            </h2>
            <span className="text-sm text-midnight-600 dark:text-sand-300">
              {rooms.length} total listings
            </span>
          </div>

          {error && <p className="text-sm text-red-600 dark:text-red-400 mb-4">{error}</p>}

          {loading ? (
            <p className="text-midnight-600 dark:text-sand-300">Loading inventory...</p>
          ) : rooms.length === 0 ? (
            <p className="text-midnight-600 dark:text-sand-300">No hotels found.</p>
          ) : (
            <div className="space-y-3">
              {rooms.map((room) => (
                <div
                  key={room.id}
                  className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 rounded-lg border border-sand-200 dark:border-midnight-700"
                >
                  <div>
                    <p className="font-semibold text-midnight-900 dark:text-sand-50">{room.name}</p>
                    <p className="text-sm text-midnight-600 dark:text-sand-300">
                      ${room.price}/night • {room.category} • {room.maxGuests} guests
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" onClick={() => startEdit(room)}>
                      Edit
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => removeRoom(room.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
