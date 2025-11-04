import React from "react";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";
import Card from "react-bootstrap/Card";
import { Button } from "react-bootstrap";

const App = () => {
  let name = "sirine";

  return (
    <>
      <React.Fragment>
        <Card style={{ width: "18rem" }}>
          <Card.Img variant="top" src="holder.js/100px180" />
          <Card.Body>
            <Card.Title>
              <Name></Name>
            </Card.Title>
            <Card.Title>
              <Price></Price>
            </Card.Title>
            <Card.Title>
              <Description></Description>
            </Card.Title>
            <Card.Title>
              <Image></Image>
            </Card.Title>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>
      </React.Fragment>
      <h1>hello {name ? name : "there"}</h1>
    </>
  );
};
export default App;
