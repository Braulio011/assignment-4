import { useState } from "react";
import { preferences as defaultpreferences} from "../data/DummyData.js";
import { TripContext } from "./TripContext";

export function TripProvider({ children }){
    const [destination, setDestination] = useState("");
    const [preferences, setPreferences] = useState(defaultpreferences);
    const [selectedTripId, setSelectedTripId] = useState(null);
    const [tripStatus, setTripStatus] = useState(null);
    const [disruption, setDisruption] = useState(false);
    const [supportStatus, setSupportStatus] = useState(null);

    const contextValue = {
        destination,
        preferences,
        selectedTripId,
        tripStatus,
        disruption,
        supportStatus,
        setDestination,
        setPreferences,
        setSelectedTripId,
        setTripStatus,
        setDisruption,
        setSupportStatus
    };

    return (
        <TripContext.Provider value={contextValue}>
            {children}
        </TripContext.Provider>
    )
}