import React from "react";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";
import { Card, Container } from "react-bootstrap";

const firstName = "Walid"; // Change this or leave empty

function App() {
  return (
    <Container className="flex flex-col items-center mt-10">
      <Card className="w-96 shadow-lg p-4">
        <Image />
        <Name />
        <Price />
        <Description />
      </Card>

      <div className="mt-6 text-center">
        {firstName ? (
          <>
            <p className="text-lg font-medium">Hello, {firstName}!</p>
            <img
              src="https://via.placeholder.com/100"
              alt={firstName}
              className="mx-auto rounded-full mt-2"
            />
          </>
        ) : (
          <p className="text-lg font-medium">Hello, there!</p>
        )}
      </div>
    </Container>
  );
}

export default App;
