import { useContext } from "react"
import { TripContext } from "../context/TripContext"
import { trips } from "../data/DummyData"
import { useNavigate } from "react-router-dom"
import "../style/RouteResults.css"

export default function RouteResults() {
  // Saves the destination chosen and selected route to TripContext
  const {destination, setSelectedTripId, preferences} = useContext(TripContext)  
  const navigate = useNavigate()
  const naviConfirm = () => navigate("/confirm")

  const filteredTrips = trips.filter(trip =>
  (!preferences.stepFree || trip.stepFree) &&
  (!preferences.ramp || trip.ramp) &&
  (!preferences.wheelchairSpace || trip.wheelchairSpace) &&
  (preferences.walking || !trip.walking))  //Default to true, if false, no routes show.

  return (
    <main className="route-results">

      <h1>Available Routes</h1>

      <p className="route-destination">
        {destination}
      </p>

      <p className="route-count">
        {filteredTrips.length} routes available
        </p>


      {filteredTrips.length === 0 && (<p role="status">
        No routes match your accessibility preferences.
      </p>)}

      {filteredTrips.map((trip) => {
        const saveAndConfirm = () => {
          setSelectedTripId(trip.trip)
          naviConfirm()
        }

        return (
          <div className="result-card" key={trip.trip}>

            <div className="route-header">
              <h2>Route {trip.route}</h2>
              <span>{trip.estimate}</span>
            </div>

            <p className="route-arrival">
              Arrives at {trip.arrival}
            </p>

            <div className="route-features">

              <span className={trip.stepFree ? "available" : "unavailable"}>
                {trip.stepFree ? "✓ Step-free" : "✕ Not step-free"}
              </span>

              <span className={trip.ramp ? "available" : "unavailable"}>
                {trip.ramp ? "✓ Ramp access" : "✕ No ramp"}
              </span>

              <span className={trip.wheelchairSpace ? "available" : "unavailable"}>
                {trip.wheelchairSpace
                  ? "✓ Wheelchair space"
                  : "✕ No wheelchair space"}
              </span>

              <span className="walking-status">
                {trip.walking
                  ? "Walking required"
                  : "✓ No walking required"}
              </span>

            </div>

            <button
              className="select-route-button"
              type="button"
              onClick={saveAndConfirm}
            >
              Select Route
            </button>

          </div>
        )
      })}
    </main>
  )
}