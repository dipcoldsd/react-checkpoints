import React from 'react';
import { Card, Button } from 'react-bootstrap';

const Player = ({ name, team, nationality, jerseyNumber, age, imgSrc }) => {
  return (
    <Card style={{ width: '18rem', margin: '10px', textAlign: 'center' }}>
      <Card.Img variant="top" src={imgSrc} alt={name} style={{ height: '250px', objectFit: 'cover' }} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey #:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
        <Button variant="primary">View Profile</Button>
      </Card.Body>
    </Card>
  );
};

// Default props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: "N/A",
  imgSrc: "https://via.placeholder.com/150"
};

export default Player;
