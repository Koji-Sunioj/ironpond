import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import Alert from "react-bootstrap/Alert";

import { Link } from "react-router-dom";

import { skills, summaries, imgStyle } from "../utils/data.js";

const HomePage = ({ mode }) => {
  return (
    <>
      <Row className="mb-2">
        <h2>I am a...</h2>
        {summaries.map((summary) => {
          const { photo, title, content } = summary;
          return (
            <Col lg={4} className="mb-3" key={title}>
              <Card bg={mode}>
                <Card.Img variant="top" src={photo} style={imgStyle} />
                <Card.Body>
                  <Card.Title>{title}</Card.Title>
                  <Card.Text
                    dangerouslySetInnerHTML={{ __html: content }}
                  ></Card.Text>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
      <Row className="mb-2">
        <h2>In summary, I have skills in... </h2>
        {skills.map(
          (skill) =>
            !skill.title.includes("People and culture") && (
              <p key={skill.title}>
                <strong>{skill.title}</strong>
              </p>
            )
        )}
        <p>
          ...and many other interpersonal, client facing or team building
          skills!
        </p>
      </Row>
    </>
  );
};

export default HomePage;
