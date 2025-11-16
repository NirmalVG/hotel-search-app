import { useState } from "react"

interface Hotel {
  id: number
  name: string
  location: string
}

const initialNewHotelState = {
  id: 0,
  name: "",
  location: "",
}

const AddHotelPanel: React.FC<{ onAddHotel: (hotel: Hotel) => void }> = ({
  onAddHotel,
}) => {
  const [newHotel, setNewHotel] = useState<Hotel>(initialNewHotelState)

  const handleAddHotel = (e: React.FormEvent) => {
    e.preventDefault()

    if (newHotel.name.trim() === "" || newHotel.location.trim() === "") {
      alert("Please fill in both hotel name and location.")
      return
    }

    onAddHotel({ ...newHotel, id: Date.now() }) // unique id
    setNewHotel(initialNewHotelState)
  }

  return (
    <div>
      <form onSubmit={handleAddHotel}>
        <div>
          <label htmlFor="name">Hotel Name</label>
          <input
            type="text"
            id="name"
            value={newHotel.name}
            onChange={(e) => setNewHotel({ ...newHotel, name: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="location">Location</label>
          <input
            type="text"
            id="location"
            value={newHotel.location}
            onChange={(e) =>
              setNewHotel({ ...newHotel, location: e.target.value })
            }
          />
        </div>

        <button type="submit" disabled={!newHotel.name || !newHotel.location}>
          Add Hotel
        </button>
      </form>
    </div>
  )
}

export default AddHotelPanel
