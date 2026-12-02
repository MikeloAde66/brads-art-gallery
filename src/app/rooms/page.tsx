import type { Metadata } from 'next';
import { Suspense } from 'react';
import RoomVisualizer from '@/components/RoomVisualizer';

export const metadata: Metadata = {
  title: "Rooms — Brad's Art Gallery",
};

export default function RoomsPage() {
  return (
    <main className="flex-1">
      <Suspense fallback={null}>
        <RoomVisualizer />
      </Suspense>
    </main>
  );
}
