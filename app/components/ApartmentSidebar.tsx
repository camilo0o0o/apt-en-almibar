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
      <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-sm overflow-hidden">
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
    <div className="w-32 md:w-40 shrink-0 bg-brand-beige/50 rounded-lg p-3 flex flex-col max-h-[calc(100vh-180px)]">
      <div className="text-xs text-brand-green mb-2">Arrastra los objetos para agregar</div>
      <button className="w-full text-sm font-bold text-brand-green mb-4 px-2 py-1 underline">
        {title}
      </button>
      <div className="relative flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto pr-2">
          {items.map(item => (
            <SidebarItem key={item.id} item={item} />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-[rgba(244,236,222,0.95)] via-[rgba(244,236,222,0.6)] to-transparent backdrop-blur-[2px]" />
      </div>
    </div>
  );
}
