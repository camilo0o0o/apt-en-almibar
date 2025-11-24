'use client';

import React from 'react';
import Image from 'next/image';
import { useDrag } from 'react-dnd';
import { ApartmentItem } from '../data/apartmentItems';

interface SidebarItemProps {
  item: ApartmentItem;
}

function SidebarItem({ item }: SidebarItemProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'apartment-item',
    item: item,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={(node) => {
        drag(node);
      }}
      className="cursor-grab active:cursor-grabbing mb-3"
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-sm shadow-sm hover:shadow-md transition-shadow overflow-hidden">
        <Image
          src={item.imagePath}
          alt={item.id}
          fill
          className="object-contain"
          sizes="96px"
        />
      </div>
    </div>
  );
}

interface ApartmentSidebarProps {
  title: string;
  items: ApartmentItem[];
}

export default function ApartmentSidebar({ title, items }: ApartmentSidebarProps) {
  return (
    <div className="w-32 md:w-40 flex-shrink-0 bg-brand-beige/50 rounded-lg p-4">
      <div className="text-xs text-brand-green mb-2">Haz click para agregar</div>
      <button className="w-full text-sm font-medium text-brand-green mb-4 px-2 py-1 bg-white/50 rounded hover:bg-white/70 transition-colors">
        {title}
      </button>
      <div className="overflow-y-auto max-h-[calc(100vh-200px)] pr-2">
        {items.map(item => (
          <SidebarItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
