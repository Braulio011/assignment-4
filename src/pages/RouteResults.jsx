import { useContext } from "react"
import { TripContext } from "../context/TripContext"

export default function RouteResults() {
  const {destination} = useContext(TripContext)

  return (
    <div>
      <h1> Routes to {destination} </h1>
    </div>
  )
}