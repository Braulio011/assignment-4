import { useContext, useState } from "react"
import { TripContext } from "../context/TripContext"
import "../style/AccessPrefer.css"

const options = [
  { id: "stepFree", label: "Step-free route" },
  { id: "ramp", label: "Ramp access" },
  { id: "wheelchairSpace", label: "Wheelchair space" },
  { id: "walking", label: "Allow walking" }
]

export default function AccessPrefer() {
  const { preferences, setPreferences } = useContext(TripContext)

  const [draft, setDraft] = useState({ ...preferences })
  const [saved, setSaved] = useState(false)

  function togglePreference(id) {
    setDraft(previous => ({
      ...previous,
      [id]: !previous[id]
    }))

    setSaved(false)
  }

  function savePreferences() {
    setPreferences({ ...draft })

    localStorage.setItem(
      "accessibilityPreferences",
      JSON.stringify(draft)
    )

    setSaved(true)
  }

  function resetPreferences() {
    const defaults = {
      stepFree: false,
      ramp: false,
      wheelchairSpace: false,
      walking: true
    }

    setDraft(defaults)
    setPreferences(defaults)
    localStorage.removeItem("accessibilityPreferences")
    setSaved(false)
  }

  return (
    <main className="settings-page">

      <h1>Settings</h1>

      <p>
        Set your accessibility preferences for future trips.
      </p>

      <h3 id="accessibility-heading" className="settings-heading">
          Accessibility Preferences
        </h3>

        <fieldset
          className="settings-card"
          aria-labelledby="accessibility-heading"
>
        {options.map(option => (
          <label className="settings-row" key={option.id}>

            <span>{option.label}</span>

            <input
              className="settings-toggle"
              type="checkbox"
              role="switch"
              checked={!!draft[option.id]}
              onChange={() => togglePreference(option.id)}
            />

          </label>
        ))}

      </fieldset>

      <button
        className="save-settings-button"
        onClick={savePreferences}
      >
        Save Preferences
      </button>

      {saved && (
        <p className="settings-feedback" role="status">
          Preferences saved successfully.
        </p>
      )}

      <button
        className="reset-settings-button"
        onClick={resetPreferences}
      >
        Reset Preferences
      </button>

    </main>
  )
}