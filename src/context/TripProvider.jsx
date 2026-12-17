import { useState } from "react";
import { preferences as defaultpreferences} from "../data/DummyData.js";
import { TripContext } from "./TripContext";

const startPreferences = {}

defaultpreferences.forEach((item) => {
    startPreferences[item.id] = item.savedDefault
})

export function TripProvider({ children }){
    const [destination, setDestination] = useState("");
    const [preferences, setPreferences] = useState(startPreferences);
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