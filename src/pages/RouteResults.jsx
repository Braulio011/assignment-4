import { useContext } from "react"
import { TripContext } from "../context/TripContext"
import { trips } from "../data/DummyData"
import { useNavigate } from "react-router-dom"

export default function RouteResults() {
  // Saves the destination chosen and selected route to TripContext
  const {destination, setSelectedTripId} = useContext(TripContext)

  //Navigates to the Trip Confirm page
  const navigate = useNavigate()
  const naviConfirm = () => navigate("/confirm")
  
  // It loops through the trips array, returning the details of each trip/route
  // The selected route will be saved and the page change to the Trip Confirm page
  return (
    <div>
      <h1> Routes to {destination} </h1>

      {trips.map( (trip) => {
          const saveAndConfirm = () => {
          setSelectedTripId(trip.trip)
          naviConfirm()
        }
        return(
        <div className="card" key={trip.trip}>
          <h2>Route {trip.route}</h2>
          <p>Arrives in: {trip.arrival}</p>
          <p>Trip Length: {trip.estimate}</p>
          <h2> Accessibility Information</h2>
          <p>{trip.stepFree ? "Does have step free acess" : "Does not have step free acess"}</p>
          <p>{trip.ramp ? "Has a ramp" : "Has no ramp"}</p>
          <p>{trip.wheelchairSpace ? "Has Wheelchair Space" : "Has no Wheelchair Space"}</p>
          <p>{trip.walking ? "Do not have to travel remaining distance" : "Have to travel remaining distance"}</p>

          <button type="button" onClick={saveAndConfirm}>Select Route</button>
        </div>
      )})}
    </div>
  )
}