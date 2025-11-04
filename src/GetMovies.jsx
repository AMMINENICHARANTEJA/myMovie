import React, { useEffect, useState } from "react";
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import Card from 'react-bootstrap/Card';
let GetMovies=()=>{
    let [movies,setmovies]=useState([]);
    let [search,searchmovie]=useState("")
useEffect(()=>{
 fetch("https://api.themoviedb.org/3/trending/all/day?&api_key=81f681959d1370775df79490d6678e1b&language=en-US")
 .then(res=>res.json()).then(data=>setmovies(data.results)).catch(err=>console.log(err))
},[])

function getmovie(){
  fetch(`https://api.themoviedb.org/3/search/movie?query=${search}&api_key=43d06984af2fec79e1ef5baa3b7a851a`)
  .then(res=>res.json()).then(res=>setmovies(res.results)).catch(err=>console.log(err))
  return
}

return(
    <div>
           <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">Navbar scroll</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="#action1">Home</Nav.Link>
            <Nav.Link href="#action2">Link</Nav.Link>
            <NavDropdown title="Link" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">
                Something else here
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#" disabled>
              Link
            </Nav.Link>
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
              onChange={(e)=>searchmovie(e.target.value)}
            />
            <Button variant="outline-success" onClick={getmovie}>Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <Carousel>
        {movies.map((res=>
                <div>
                    <img src={`https://image.tmdb.org/t/p/original${res.backdrop_path}`} alt={res.title || res.name} />
                    <p className="legend">{res.overview}</p>
                </div>))}
    </Carousel>   
    <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
  {movies.map((res) => (
    res.poster_path && ( // only show cards with images
      <Card style={{ width: '18rem' }} key={res.id}>
        <Card.Img
          variant="top"
          src={`https://image.tmdb.org/t/p/w500${res.poster_path}`}
          alt={res.title || res.name}
        />
        <Card.Body>
          <Card.Title>{res.title || res.name}</Card.Title>
          <Card.Text>
            {(res.overview).slice(0,100)}
          </Card.Text>
          <Button variant="primary">More Details</Button>
        </Card.Body>
      </Card>
    )
  ))}
</div>
        
    </div>
)
}
export default GetMovies;