import { writable, derived } from 'svelte/store';
import { v4 as uuidv4 } from 'uuid';

// Check if we are in a browser environment
const isBrowser = typeof window !== 'undefined';

// Initial data structure for a spot
const initialSpots = [];

// Helper function to get spots from localStorage
const getSpotsFromLocalStorage = () => {
  if (!isBrowser) return initialSpots;
  const savedSpots = localStorage.getItem('zenzone-spots');
  return savedSpots ? JSON.parse(savedSpots) : initialSpots;
};

// Create the writable store
const spotsStore = writable(getSpotsFromLocalStorage());

// Subscribe to changes and save to localStorage
if (isBrowser) {
  spotsStore.subscribe(value => {
    localStorage.setItem('zenzone-spots', JSON.stringify(value));
  });
}

// Exported functions
export const spots = spotsStore;

export const addSpot = (spotData) => {
  const newSpot = {
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    ...spotData
  };
  spotsStore.update(currentSpots => [newSpot, ...currentSpots]);
};

export const updateSpot = (id, updatedData) => {
  spotsStore.update(currentSpots =>
    currentSpots.map(spot => (spot.id === id ? { ...spot, ...updatedData } : spot))
  );
};

export const deleteSpot = (id) => {
  spotsStore.update(currentSpots => currentSpots.filter(spot => spot.id !== id));
};

export const getStats = derived(spots, $spots => {
  const totalSpots = $spots.length;
  const favoriteSpots = $spots.filter(spot => spot.isFavorite).length;
  const averageRating = totalSpots > 0 ? $spots.reduce((sum, spot) => sum + spot.rating, 0) / totalSpots : 0;
  return {
    totalSpots,
    favoriteSpots,
    averageRating: averageRating.toFixed(1)
  };
});

export const exportData = () => {
    if (!isBrowser) return;
    spotsStore.subscribe(value => {
        const dataStr = JSON.stringify(value, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        const exportFileDefaultName = 'zenzone_backup.json';
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    })();
};

export const importData = (file) => {
  if (!isBrowser || !file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const importedSpots = JSON.parse(e.target.result);
      // a simple validation to make sure we're importing an array
      if (Array.isArray(importedSpots)) {
        spotsStore.set(importedSpots);
      } else {
        alert('Invalid file format');
      }
    } catch (error) {
      alert('Error parsing file');
      console.error(error);
    }
  };
  reader.readAsText(file);
};
