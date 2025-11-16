import { useState } from "react"
import { hotel } from "../data/hotel"
import HotelItem from "./HotelItem"
import AddHotelPanel from "./AddHotelPanel"

interface Hotel {
  id: number
  name: string
  location: string
}

const HotelList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredHotels, setFilteredHotels] = useState<Hotel[]>(hotel)

  const handleAddHotel = (newHotel: Hotel) => {
    setFilteredHotels((prevHotels) => [
      ...prevHotels,
      { ...newHotel, id: prevHotels.length + 1 }, // assign new id
    ])
  }

  // Debounce function to delay the filter action
  const debounce = (func: Function, delay: number) => {
    let timer: ReturnType<typeof setTimeout>
    return function (this: any, ...args: any[]) {
      clearTimeout(timer)
      timer = setTimeout(() => func.apply(this, args), delay)
      //Cleanup function to clear the timeout when the component unmounts
      return () => {
        clearTimeout(timer)
      }
    }
  }

  const handleSearchDebounced = debounce((searchTerm: string) => {
    const filtered = hotel.filter((hotel) =>
      hotel.location.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredHotels(filtered)
  }, 300)

  return (
    <>
      {/* Display message if no hotels found */}
      {filteredHotels.length === 0 && <p>No hotels found.</p>}

      {/* Add hotel form */}
      <AddHotelPanel onAddHotel={handleAddHotel} />
      <input
        type="text"
        placeholder="Search by location..."
        value={searchTerm}
        onChange={(e: any) => {
          setSearchTerm(e.target.value)
          handleSearchDebounced(e.target.value)
        }}
      />
      {/* Hotel List */}
      {filteredHotels.length > 0 &&
        filteredHotels.map((hotel) => (
          <HotelItem key={hotel.id} hotel={hotel} />
        ))}
    </>
  )
}

export default HotelList
