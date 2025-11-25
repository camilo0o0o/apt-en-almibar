'use client';

import React, { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import InteractiveApartment from './InteractiveApartment';
import ApartmentSidebar from './ApartmentSidebar';
import ContentCard from './ContentCard';
import { tengoItems, traerItems, ApartmentItem } from '../data/apartmentItems';

export interface CanvasItem {
  item: ApartmentItem;
  position: { x: number; y: number };
  id: string;
}

export default function ApartmentCanvas() {
  const [tengoInventory, setTengoInventory] = useState<ApartmentItem[]>(tengoItems);
  const [traerInventory, setTraerInventory] = useState<ApartmentItem[]>(traerItems);
  const [canvasItems, setCanvasItems] = useState<CanvasItem[]>([]);

  const handleUndoLast = () => {
    if (canvasItems.length === 0) return;

    const lastItem = canvasItems[canvasItems.length - 1];
    const itemToReturn = lastItem.item;

    // Remove from canvas
    setCanvasItems(prev => prev.filter(item => item.id !== lastItem.id));

    // Return to appropriate inventory
    if (itemToReturn.source === 'tengo') {
      setTengoInventory(prev => [...prev, itemToReturn].sort((a, b) => a.id.localeCompare(b.id)));
    } else {
      setTraerInventory(prev => [...prev, itemToReturn].sort((a, b) => a.id.localeCompare(b.id)));
    }
  };

  const handleItemDrop = (item: ApartmentItem, position: { x: number; y: number }) => {
    // Check if item already exists on canvas
    const existingOnCanvas = canvasItems.find(ci => ci.item.id === item.id);
    if (existingOnCanvas) {
      return; // Item already on canvas
    }

    // Add to canvas
    const newCanvasItem: CanvasItem = {
      item,
      position,
      id: `canvas-${item.id}-${Date.now()}`,
    };

    setCanvasItems(prev => [...prev, newCanvasItem]);

    // Remove from inventory
    if (item.source === 'tengo') {
      setTengoInventory(prev => prev.filter(invItem => invItem.id !== item.id));
    } else {
      setTraerInventory(prev => prev.filter(invItem => invItem.id !== item.id));
    }
  };

  const handleItemMove = (canvasItemId: string, newPosition: { x: number; y: number }) => {
    setCanvasItems(prev =>
      prev.map(item =>
        item.id === canvasItemId
          ? { ...item, position: newPosition }
          : item
      )
    );
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex w-full gap-2 items-stretch justify-center max-h-full">
        {/* Left Sidebar - Lo que tengo */}
        <ApartmentSidebar
          title="Lo que tengo"
          items={tengoInventory}
        />

        {/* Center Canvas - Inside ContentCard */}
        <div className="flex-1 flex items-center justify-center">
          <ContentCard 
            isVisible={true} 
            hideChildren={true} 
            useApartmentBackground={true}
          >
            <InteractiveApartment
              canvasItems={canvasItems}
              onItemDrop={handleItemDrop}
              onItemMove={handleItemMove}
              onUndo={handleUndoLast}
              canUndo={canvasItems.length > 0}
            />
          </ContentCard>
        </div>

        {/* Right Sidebar - Lo que quiero */}
        <ApartmentSidebar
          title="Lo que quiero"
          items={traerInventory}
        />
      </div>
    </DndProvider>
  );
}
