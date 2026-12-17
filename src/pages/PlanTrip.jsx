import { useContext } from "react"
import { TripContext } from "../context/TripContext"
import { destinations } from "../data/DummyData.js"
import { Link } from "react-router-dom"

export default function PlanTrip() {
  const {destination, setDestination } = useContext(TripContext)

  return (
    <div>
      <label htmlFor={"destination"}> Choose a destination: </label>
        <select id="destination" value={destination} onChange={(e) => setDestination(e.target.value)}>
          <option value=""> Choose a Destination </option>
            {destinations.map( (place) => (
              <option key={place} value={place}>
                {place}
              </option>
            )
            )
            }
      </select>
      <Link to="/results"> Results </Link>

    </div>
  )
}