import type { Metadata } from 'next';
import RoomVisualizer from '@/components/RoomVisualizer';

export const metadata: Metadata = {
  title: "Rooms — Brad's Art Gallery",
};

export default function RoomsPage() {
  return (
    <main className="flex-1">
      <RoomVisualizer />
    </main>
  );
}
