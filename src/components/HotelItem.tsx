interface Hotel {
  id: number
  name: string
  location: string
}

const HotelItem: React.FC<{ hotel: Hotel }> = ({ hotel }) => {
  return (
    <>
      <h2>{hotel.name}</h2>
      <p>Location: {hotel.location}</p>
    </>
  )
}

export default HotelItem
