"use client"

import { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const relevantIconNames = [
  'Home', 'Award', 'Baby', 'Banknote', 'Bike', 'Bitcoin', 'Bone', 'Book', 'Briefcase', 'Bus',
  'Cake', 'Camera', 'Car', 'Cat', 'Cigarette', 'Clapperboard', 'Coffee', 'Computer', 'ConciergeBell',
  'Construction', 'CreditCard', 'Dog', 'DollarSign', 'Droplets', 'Dumbbell', 'FerrisWheel',
  'Film', 'Fish', 'Flag', 'Flame', 'Flower', 'Fuel', 'Gamepad2', 'Gift', 'GraduationCap', 'Grape',
  'Hammer', 'HandPlatter', 'HeartPulse', 'HelpingHand', 'IceCream', 'Landmark', 'Laptop',
  'Laugh', 'Leaf', 'Lightbulb', 'Music', 'Paintbrush', 'PartyPopper', 'PawPrint', 'Phone',
  'Piano', 'PictureInPicture', 'Pill', 'Pizza', 'Plane', 'Plug', 'Plus', 'Receipt', 'Repeat',
  'Shirt', 'ShoppingBasket', 'ShoppingCart', 'Smartphone', 'Smile', 'Sparkles',
  'Speaker', 'Star', 'Store', 'Tag', 'Ticket', 'Train', 'Trash', 'TreePalm', 'Trophy',
  'Tv', 'Umbrella', 'UtensilsCrossed', 'Wallet', 'Watch', 'Wifi', 'Wrench', 'Zap'
] as const;

const iconMap: Record<string, LucideIcon> = relevantIconNames.reduce((acc, name) => {
  const iconComponent = ((LucideIcons as unknown) as Record<string, LucideIcon>)[name];
  if (iconComponent) {
    acc[name] = iconComponent;
  }
  return acc;
}, {} as Record<string, LucideIcon>);

interface IconPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onIconSelect: (iconName: string) => void;
}

export function IconPickerModal({ isOpen, onClose, onIconSelect }: IconPickerModalProps) {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredIcons = relevantIconNames.filter(name =>
    name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleIconClick = (iconName: string) => {
    onIconSelect(iconName);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000
    }}>
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px',
        width: '90%', maxWidth: '600px', maxHeight: '80vh',
        display: 'flex', flexDirection: 'column',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ margin: 0, fontSize: '20px', color: 'var(--text-color)' }}>
            Selecione um Ícone
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-color)', padding: '8px' }}>
            <LucideIcons.X size={24} />
          </button>
        </div>

        <input
          type="text"
          placeholder="Buscar ícone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%', padding: '12px', borderRadius: '8px',
            border: '1px solid var(--border-color)', background: 'var(--input-bg)',
            color: 'var(--text-color)', fontSize: '16px', marginBottom: '16px',
            boxSizing: 'border-box'
          }}
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))',
          gap: '12px',
          overflowY: 'auto',
          flex: 1,
          paddingRight: '10px'
        }}>
          {filteredIcons.map((name) => {
            const IconComponent = iconMap[name];
            return (
              <button
                key={name}
                type="button"
                onClick={() => handleIconClick(name)}
                title={name}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)',
                  background: 'transparent', color: 'var(--text-color)', cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--hover-bg)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <IconComponent size={24} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}