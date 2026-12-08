import { Card, Col, Container, Row } from "react-bootstrap"

import trips from "../../data/Trip"
import { useNavigate } from "react-router-dom"

const Trip = () => {

  const navigate = useNavigate()

  return (


    <Container>
      <Row>
        {trips.map((t) => {
          return (
            <>
              <Col key={t.id} xs={12} sm={6} md={4} lg={4} className="mb-3 ">
                <Card className="h-100 p-1" >
                  <Card.Img height="350rem" variant="top" src={t.image} />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title>{t.title}</Card.Title>
                    <Card.Text>{t.description}</Card.Text>


                    <div className="mt-auto">
                      <h5 className="text-primary">
                        ₹{t.price}
                      </h5>
                      <p className="mb-0">⭐ {t.rating} Rating</p>
                    </div>
                    <br />
                    <button onClick={() => navigate(`/trips/${t.id}`)}>More Details</button>
                  </Card.Body>
                </Card>

              </Col>
            </>
          )
        })}
      </Row>
    </Container>
  )
}

export default Trip