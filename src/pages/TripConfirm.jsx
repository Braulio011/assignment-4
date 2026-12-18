import { useContext } from "react"
import { TripContext } from "../context/TripContext"
import { trips } from "../data/DummyData"
import { useNavigate } from "react-router-dom"
import "../style/TripConfirm.css"

export default function TripConfirm() {
  const {selectedTripId, setTripStatus} = useContext(TripContext)

  const navigate = useNavigate()
  const naviStatus = () => 
  {
  setTripStatus("confirmed")
  navigate("/status")
  }
  const naviResult = () => navigate("/results")


  const selectedTrip = trips.find((trip) => trip.trip === selectedTripId);

    return (
    <main className="trip-confirm">
      <h1>Confirm Trip</h1>

      {selectedTrip ? (
        <div className="confirm-card">

          <h2>Route {selectedTrip.route}</h2>

          <p>Destination:</p>
          <p>{selectedTrip.destinations}</p>

          <hr />

          <div className="confirm-row">
            <span>Arrival time</span>
            <strong>{selectedTrip.arrival}</strong>
          </div>

          <div className="confirm-row">
            <span>Trip duration</span>
            <strong>{selectedTrip.estimate}</strong>
          </div>

          <hr />

          <h3>Accessibility</h3>

          <div className="confirm-features">
            <p>{selectedTrip.stepFree
              ? "✓ Step-free access" : "✕ Not step-free"}</p>

            <p>{selectedTrip.ramp
              ? "✓ Ramp access" : "✕ No ramp"}</p>

            <p>{selectedTrip.wheelchairSpace
              ? "✓ Wheelchair space" : "✕ No wheelchair space"}</p>

            <p>{selectedTrip.walking
              ? "No walking required" : "Walking required"}</p>
          </div>

          <button
            className="confirm-button"
            type="button"
            onClick={naviStatus}
          >
            Confirm Trip
          </button>

          <button
            className="return-button"
            type="button"
            onClick={naviResult}
          >
            Back to Routes
          </button>

        </div>
      ) : (
        <div>
          <p role="alert">No trip selected.</p>
          <button
            className="return-button"
            onClick={naviResult}
          >
            Back to Routes
          </button>
        </div>
      )}
    </main>
  )
}