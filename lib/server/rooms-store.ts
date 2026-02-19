import { ObjectId, WithId } from 'mongodb';
import { Room } from '@/types';
import { rooms as seedRooms } from '@/lib/data';
import { getDb } from '@/lib/server/mongodb';

type RoomRecord = Omit<Room, 'id'>;
type RoomDoc = WithId<RoomRecord>;

const normalizeRoom = (doc: RoomDoc): Room => ({
  id: doc._id.toHexString(),
  name: doc.name,
  description: doc.description,
  price: doc.price,
  image: doc.image,
  category: doc.category,
  rating: doc.rating,
  amenities: doc.amenities,
  maxGuests: doc.maxGuests,
});

export const getAllRooms = async (): Promise<Room[]> => {
  const db = await getDb();
  if (!db) {
    return seedRooms;
  }

  const collection = db.collection<RoomRecord>('rooms');
  const count = await collection.countDocuments();
  if (count === 0) {
    await collection.insertMany(
      seedRooms.map((room) => ({
        name: room.name,
        description: room.description,
        price: room.price,
        image: room.image,
        category: room.category,
        rating: room.rating,
        amenities: room.amenities,
        maxGuests: room.maxGuests,
      }))
    );
  }

  const docs = await collection.find({}).toArray();
  return docs.map(normalizeRoom);
};

export const createRoom = async (payload: Omit<Room, 'id'>): Promise<Room> => {
  const db = await getDb();
  if (!db) {
    return {
      id: crypto.randomUUID(),
      ...payload,
    };
  }

  const collection = db.collection<RoomRecord>('rooms');
  const result = await collection.insertOne(payload);
  return {
    id: result.insertedId.toHexString(),
    ...payload,
  };
};

export const updateRoom = async (
  roomId: string,
  payload: Partial<Omit<Room, 'id'>>
): Promise<Room | null> => {
  const db = await getDb();
  if (!db) {
    return null;
  }
  if (!ObjectId.isValid(roomId)) {
    return null;
  }

  const collection = db.collection<RoomRecord>('rooms');
  await collection.updateOne({ _id: new ObjectId(roomId) }, { $set: payload });
  const updated = await collection.findOne({ _id: new ObjectId(roomId) });
  if (!updated) {
    return null;
  }

  return normalizeRoom(updated);
};

export const deleteRoom = async (roomId: string): Promise<boolean> => {
  const db = await getDb();
  if (!db) {
    return true;
  }
  if (!ObjectId.isValid(roomId)) {
    return false;
  }

  const collection = db.collection<RoomRecord>('rooms');
  const result = await collection.deleteOne({ _id: new ObjectId(roomId) });
  return result.deletedCount > 0;
};
