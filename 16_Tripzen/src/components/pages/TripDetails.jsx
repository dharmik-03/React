import React from 'react'
import { useParams } from 'react-router-dom'
import trips from '../../data/Trip'

const TripDetails = () => {
  const { id } = useParams()

  const trip = trips.find((t) => t.id === Number(id))

  return (
    <>
      <br />
      <div className="container" style={{ display: "flex" }}>
        <div className=" box1" style={{ width: "70%" }}>
          <img src={trip.image} alt="" style={{ height: "600px", width: "90%", borderRadius: "20px" }} />
          <br />
          <br />
          <h3>{trip.title}</h3>
          <br />
          <p>{trip.description}</p>
          <br />
          <div style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            gap: "70px",
            width: "100%"
          }}>
            <p>Duration : {trip.duration} </p>
            <p>Rating : {trip.rating}</p>
            <p>Reviews : {trip.reviews}</p>
            <p>Category : {trip.category}</p>

          </div>
          <p><h3>Include : </h3>{trip.included.map((t, index) => (
            <p key={index}>{index + 1 + "."}{t}</p>
          ))}</p>
          <br />

        </div>
        <div className='box2'>
          <h1>{trip.destination}</h1>
          <br />
          <p><h3>Highlights :</h3>{trip.highlights.map((t, index) => (
            <p key={index}>{index + 1 + "."}{t}</p>
          ))}</p>



          <br />
         
            <p>Duration : {trip.duration} </p>
            
            <p>Category : {trip.category}</p>


            <br />

            <h1>Price ₹{trip.price}</h1>
            <br />
            <button>Book Now</button>

         
        </div>
        <br />


      </div>
    </>
  )
}

export default TripDetails