'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { useDrop, useDrag } from 'react-dnd';
import { CanvasItem } from './ApartmentCanvas';
import { ApartmentItem } from '../data/apartmentItems';

interface CanvasPlacedItemProps {
  canvasItem: CanvasItem;
  onMove: (id: string, position: { x: number; y: number }) => void;
}

function CanvasPlacedItem({ canvasItem, onMove }: CanvasPlacedItemProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'canvas-item',
    item: () => ({ id: canvasItem.id, currentPosition: canvasItem.position }),
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const style = {
    position: 'absolute' as const,
    left: `${canvasItem.position.x}px`,
    top: `${canvasItem.position.y}px`,
    zIndex: 10,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={(node) => {
        drag(node);
      }}
      style={style}
      className="cursor-move relative w-24 h-24 md:w-32 md:h-32"
    >
      <div className="relative w-full h-full overflow-hidden">
        <Image
          src={canvasItem.item.imagePath}
          alt={canvasItem.item.id}
          fill
          className="object-contain"
          sizes="128px"
        />
      </div>
    </div>
  );
}

interface InteractiveApartmentProps {
  canvasItems: CanvasItem[];
  onItemDrop: (item: ApartmentItem, position: { x: number; y: number }) => void;
  onItemMove: (canvasItemId: string, position: { x: number; y: number }) => void;
}

export default function InteractiveApartment({
  canvasItems,
  onItemDrop,
  onItemMove,
}: InteractiveApartmentProps) {
  const canvasRef = useRef<HTMLDivElement>(null);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: ['apartment-item', 'canvas-item'],
    drop: (item: ApartmentItem | { id: string; currentPosition: { x: number; y: number } }, monitor) => {
      if (!canvasRef.current) return;

      const clientOffset = monitor.getClientOffset();
      if (!clientOffset) return;

      const canvasRect = canvasRef.current.getBoundingClientRect();
      // Calculate position relative to canvas, accounting for item size
      const itemSize = 64; // Half of typical item size for centering
      const position = {
        x: Math.max(0, clientOffset.x - canvasRect.left - itemSize),
        y: Math.max(0, clientOffset.y - canvasRect.top - itemSize),
      };

      // Check if it's a canvas item (has currentPosition) or new item from sidebar (has imagePath)
      if ('currentPosition' in item) {
        // Moving existing canvas item
        onItemMove(item.id, position);
      } else if ('imagePath' in item) {
        // New item from sidebar
        onItemDrop(item as ApartmentItem, position);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  // Combine refs
  const setRefs = (node: HTMLDivElement | null) => {
    canvasRef.current = node;
    drop(node);
  };

  return (
    <div className="relative w-full h-full min-h-[500px]">
      <div
        ref={setRefs}
        className={`relative w-full h-full bg-brand-beige/30 rounded-lg transition-colors ${
          isOver ? 'bg-brand-beige/50' : ''
        } overflow-hidden`}
      >
        {/* Placed items on canvas */}
        {canvasItems.map(canvasItem => (
          <CanvasPlacedItem
            key={canvasItem.id}
            canvasItem={canvasItem}
            onMove={onItemMove}
          />
        ))}
      </div>
    </div>
  );
}
