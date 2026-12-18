import { useContext } from "react"
import { TripContext } from "../context/TripContext"
import { trips } from "../data/DummyData"
import { useNavigate } from "react-router-dom"
import "../style/RouteResults.css"

export default function RouteResults() {
  // Saves the destination chosen and selected route to TripContext
  const {destination, setSelectedTripId} = useContext(TripContext)

  //Navigates to the Trip Confirm page
  const navigate = useNavigate()
  const naviConfirm = () => navigate("/confirm")
  
  // It loops through the trips array, returning the details of each trip/route
  // The selected route will be saved and the page change to the Trip Confirm page
    return (
    <main className="route-results">

      <h1>Available Routes</h1>

      <p className="route-destination">
        {destination}
      </p>

      <p className="route-count">
        {trips.length} routes available
      </p>

      {trips.map((trip) => {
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
                  ? "✓ No walking required"
                  : "Walking required"}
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