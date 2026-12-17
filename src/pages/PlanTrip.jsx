import { useContext, useState } from "react"
import { TripContext } from "../context/TripContext"
import { destinations, preferences as preferenceOptions} from "../data/DummyData.js"
import { useNavigate } from "react-router-dom"

export default function PlanTrip() {
  // Saves the destination chosen and selected accessibility preferences to TripContext
  const {destination, setDestination, preferences, setPreferences } = useContext(TripContext)

  //Navigates to the Results page, shows a error if no destination is picked
  const navigate = useNavigate()
  const [error, setError] = useState("")
  const naviResult = () => {
      if (destination === ""){
        setError("Error: Need to pick destination")
      }
      else{
        setError("")
        navigate('/results')
      }
    }


  // It toggles selected preferences to be true/false
  function togglePreference(id) {
    setPreferences((prev) => ({
      ...prev, [id]:!prev[id]
    }))
  }

  // Shows a list of destinations (there's only one destination in the dummy data file), able to select accessibility preferences, 
  // and trying to move to the reults page without picking a destination will show a error message
  return (
    <div >
      <h1>Plan Trip</h1>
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
      {error && (
        <p role="alert">
          {error}
        </p>
      )}
      <fieldset>
        <legend> Accessibilty Preferences </legend>
        {preferenceOptions.map( (item) => (
            <div key={item.id}>
                <input type="checkbox" id = {item.id} checked = {!!preferences[item.id]} onChange={() => togglePreference(item.id)} />
                <label htmlFor={item.id}> Preferences {item.label} </label>
            </div>
          ))}
      </fieldset>
      <p>Preferences saved and applied</p>
      <button type="button" onClick={naviResult}> Results </button>

    </div>
  )
}