'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { useDrop, useDrag } from 'react-dnd';
import { CanvasItem } from './ApartmentCanvas';
import { ApartmentItem } from '../data/apartmentItems';
import { getItemSize, SIDEBAR_PREVIEW_SIZE } from '../data/itemScales';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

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

  const itemSize = getItemSize(canvasItem.item.id);

  const style = {
    position: 'absolute' as const,
    left: `${canvasItem.position.x}px`,
    top: `${canvasItem.position.y}px`,
    width: `${itemSize}px`,
    height: `${itemSize}px`,
    zIndex: 10,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={(node) => {
        drag(node);
      }}
      style={style}
      className="cursor-move relative"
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
  onUndo: () => void;
  canUndo: boolean;
}

export default function InteractiveApartment({
  canvasItems,
  onItemDrop,
  onItemMove,
  onUndo,
  canUndo,
}: InteractiveApartmentProps) {
  const canvasRef = useRef<HTMLDivElement>(null);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: ['apartment-item', 'canvas-item'],
    drop: (item: ApartmentItem | { id: string; currentPosition: { x: number; y: number } }, monitor) => {
      if (!canvasRef.current) return;

      const clientOffset = monitor.getClientOffset();
      if (!clientOffset) return;

      const canvasRect = canvasRef.current.getBoundingClientRect();
      
      // Check if it's a canvas item (has currentPosition) or new item from sidebar (has imagePath)
      if ('currentPosition' in item) {
        // Moving existing canvas item - calculate position from current client offset
        // Find the canvas item to get its actual size
        const canvasItem = canvasItems.find(ci => ci.id === item.id);
        const itemSize = canvasItem ? getItemSize(canvasItem.item.id) : 96;
        
        // Calculate position relative to canvas (same approach as new items)
        const position = {
          x: Math.max(0, clientOffset.x - canvasRect.left - itemSize / 2),
          y: Math.max(0, clientOffset.y - canvasRect.top - itemSize / 2),
        };
        onItemMove(item.id, position);
      } else if ('imagePath' in item) {
        // New item from sidebar - use sidebar preview size for offset calculation
        // This ensures the item appears where the drag preview was positioned
        // (sidebar thumbnails are all SIDEBAR_PREVIEW_SIZE regardless of final item scale)
        const position = {
          x: Math.max(0, clientOffset.x - canvasRect.left - SIDEBAR_PREVIEW_SIZE / 2),
          y: Math.max(0, clientOffset.y - canvasRect.top - SIDEBAR_PREVIEW_SIZE / 2),
        };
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
      <div className="absolute left-4 top-0 z-20">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={onUndo}
              disabled={!canUndo}
              className="w-8 h-8 flex items-center justify-center bg-gray-200 text-brand-green border-2 border-brand-green rounded opacity-70 hover:opacity-100 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
              </svg>
            </button>
          </TooltipTrigger>
          <TooltipContent>
            remover ultimo objeto
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
