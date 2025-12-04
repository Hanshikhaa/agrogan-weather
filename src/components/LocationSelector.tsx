import { MapPin, ChevronDown, Search } from 'lucide-react';
import { useState } from 'react';
import { locations, Location } from '@/data/locations';

interface LocationSelectorProps {
  selectedLocation: Location;
  onLocationChange: (location: Location) => void;
}

const LocationSelector = ({ selectedLocation, onLocationChange }: LocationSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLocations = locations.filter(location =>
    location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    location.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 bg-card/80 backdrop-blur-md px-6 py-4 rounded-xl shadow-card hover:shadow-elevated transition-all duration-300 border border-border/50 min-w-[280px]"
      >
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <MapPin className="w-5 h-5 text-primary" />
        </div>
        <div className="text-left flex-1">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Current Location</p>
          <p className="font-display text-lg font-semibold text-foreground">{selectedLocation.name}</p>
          <p className="text-sm text-muted-foreground">{selectedLocation.state}, {selectedLocation.country}</p>
        </div>
        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full mt-2 left-0 right-0 bg-card rounded-xl shadow-elevated border border-border/50 overflow-hidden z-20 animate-slide-up">
          {/* Search */}
          <div className="p-3 border-b border-border/50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-muted/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          {/* Location list */}
          <div className="max-h-64 overflow-y-auto">
            {filteredLocations.map((location) => (
              <button
                key={location.id}
                onClick={() => {
                  onLocationChange(location);
                  setIsOpen(false);
                  setSearchQuery('');
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors text-left ${
                  selectedLocation.id === location.id ? 'bg-primary/10' : ''
                }`}
              >
                <MapPin className={`w-4 h-4 ${selectedLocation.id === location.id ? 'text-primary' : 'text-muted-foreground'}`} />
                <div>
                  <p className={`font-medium ${selectedLocation.id === location.id ? 'text-primary' : 'text-foreground'}`}>
                    {location.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{location.state}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-10" 
          onClick={() => {
            setIsOpen(false);
            setSearchQuery('');
          }} 
        />
      )}
    </div>
  );
};

export default LocationSelector;
