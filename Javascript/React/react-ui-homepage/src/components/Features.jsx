import { Container, Row, Col, Card, Button } from 'react-bootstrap';

export default function Features() {
  return (
    <section id="features" className="py-5">
      <Container>
        <h2 className="text-center mb-4">Core Features</h2>
        <Row className="g-4">
          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body className="d-flex flex-column">
                <Card.Title>Instant Deployments</Card.Title>
                <Card.Text className="text-muted">
                  Push your code to GitHub and go live globally in seconds with zero-downtime builds.
                </Card.Text>
                <Button variant="outline-primary" className="mt-auto">Learn More</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body className="d-flex flex-column">
                <Card.Title>Real-Time Analytics</Card.Title>
                <Card.Text className="text-muted">
                  Track API latency, visitor metrics, and error logs live without third-party scripts.
                </Card.Text>
                <Button variant="outline-primary" className="mt-auto">Learn More</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body className="d-flex flex-column">
                <Card.Title>Automated Backups</Card.Title>
                <Card.Text className="text-muted">
                  Daily encrypted database snapshots with one-click point-in-time recovery.
                </Card.Text>
                <Button variant="outline-primary" className="mt-auto">Learn More</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}