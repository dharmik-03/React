import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import trips from '../../data/Trip'

const TripDetails = () => {
  const navigate = useNavigate()
  const { id } = useParams()

  const trip = trips.find((t) => t.id === Number(id))

  return (
    <>


      <br />
      <div className="container" style={{
        display: "flex",
        alignItems: "flex-start"
      }}>
        <div className=" box1" style={{ width: "70%", backgroundColor: "lightcyan", padding: "20px", borderRadius: "10px 0px 0px 10px", border: "1px solid black" }}>
          <div style={{
            width: "100%",
            backgroundColor: "lightcyan",
            padding: "20px",
            borderRadius: "10px",
            border: "1px solid black",
          }}>
            <img src={trip.image} alt="" style={{ height: "30rem", width: "100%", borderRadius: "20px" }} />
            <br />
            <h3>{trip.title}</h3>
            <p>{trip.description}</p>
            <p>Duration : {trip.duration} </p>
            <p>Rating : {trip.rating}</p>
            <p>Reviews : {trip.reviews}</p>
            <p>Category : {trip.category}</p>
            <h3>Price: ₹{trip.price}</h3>



            <br />

            <button onClick={() => navigate(`/trips/${trip.id}`)}>Book</button>

          </div>
          <br />
          {trips.filter((t) => t.id !== Number(id)).map((t) => (
            <div key={t.id} style={{
              width: "100%",
              backgroundColor: "lightcyan",
              padding: "20px",
              border: "1px solid black",
              borderRadius: "10px",
              marginTop: "20px"
            }}>

              <img
                src={t.image}
                alt=""
                style={{
                  height: "30rem",
                  width: "100%",
                  borderRadius: "20px"
                }}
              />
              <br />
              <h3>{t.title}</h3>
              <p>{t.description}</p>
              <br />
              <p>Duration: {t.duration}</p>
              <p>Rating: {t.rating}</p>
              <p>Reviews: {t.reviews}</p>
              <p>Category: {t.category}</p>
              <h3>Price: ₹{t.price}</h3>

              <br />
              <button onClick={() => navigate(`/trips/${t.id}`)}>Book</button>


            </div>
          ))}


        </div>
        <div className='box2 ' style={{
          position: "sticky",
          top: "20px",
          border: "1px solid black",
          backgroundColor: "aliceblue",
          width: "30%",
          padding: "20px",
          borderRadius: "0px 10px 10px 0px",
          alignSelf: "flex-start"
        }} >
          <h1>{trip.destination}</h1>
          <br />
          <p><h3>Highlights :</h3>{trip.highlights.map((t, index) => (
            <p key={index}>{index + 1 + "."}{t}</p>
          ))}</p>



          <br />

          <p>Duration : {trip.duration} </p>

          <p>Category : {trip.category}</p>


          <br />

          <h1>Price : ₹{trip.price}</h1>
          <br />
          <button>Book Now</button>


        </div>
        <br />


      </div>
      <br />
    </>
  )
}

export default TripDetails