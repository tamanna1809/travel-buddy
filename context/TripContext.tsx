import React, { createContext, useState, ReactNode } from "react";
import { v4 as uuidv4 } from "uuid";

export type Activity = { id: string; text: string; date: string; time: string };
export type Expense = { id: string; category: string; amount: number };
export type Trip = {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  itinerary: Activity[];
  expenses: Expense[];
  images: string[];
};

type TripContextType = {
  trips: Trip[];
  addTrip: (trip: Omit<Trip, "id">) => void;
  updateTrip: (id: string, updatedTrip: Trip) => void;
};

export const TripContext = createContext<TripContextType>({
  trips: [],
  addTrip: () => {},
  updateTrip: () => {},
});

export const TripProvider = ({ children }: { children: ReactNode }) => {
  const [trips, setTrips] = useState<Trip[]>([]);

  const addTrip = (trip: Omit<Trip, "id">) => {
    setTrips([...trips, { ...trip, id: uuidv4() }]);
  };

  const updateTrip = (id: string, updatedTrip: Trip) => {
    setTrips(trips.map((t) => (t.id === id ? updatedTrip : t)));
  };

  return (
    <TripContext.Provider value={{ trips, addTrip, updateTrip }}>
      {children}
    </TripContext.Provider>
  );
};
