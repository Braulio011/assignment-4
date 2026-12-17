import { useContext } from "react"
import { TripContext } from "../context/TripContext"
import { trips } from "../data/DummyData"
import { useNavigate } from "react-router-dom"

export default function TripConfirm() {
  const {selectedTripId} = useContext(TripContext)

  const navigate = useNavigate()
  const naviStatus = () => navigate("/status")
  const naviResult = () => navigate("/results")


  const selectedTrip = trips.find((trip) => trip.trip === selectedTripId);

  return (
    <div>
      <h1>Trip Confirmation</h1>
      <p>Selected Trip ID: {String(selectedTripId)}</p>
      {selectedTrip ? (
        <div>
          <h2>Route {selectedTrip.route}</h2>
          <p>Arrives in: {selectedTrip.arrival}</p>
          <p>Trip Length: {selectedTrip.estimate}</p>
          <h2> Accessibility Information</h2>
          <p>{selectedTrip.stepFree ? "Does have step free acess" : "Does not have step free acess"}</p>
          <p>{selectedTrip.ramp ? "Has a ramp" : "Has no ramp"}</p>
          <p>{selectedTrip.wheelchairSpace ? "Has Wheelchair Space" : "Has no Wheelchair Space"}</p>
          <p>{selectedTrip.walking ? "Do not have to travel remaining distance" : "Have to travel remaining distance"}</p>

          <button type="button" onClick={naviStatus}>Confirm Route</button>
          <button type="button" onClick={naviResult}>Return to Results</button>

        </div>) : (
          <p role="alert"> No matching trip was found</p>
        )}  
    </div>
  )
}