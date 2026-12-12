import { Container, Button } from 'react-bootstrap';

export default function Hero() {
  return (
    <section id="home" className="bg-light py-5 text-center border-bottom">
      <Container className="py-4">
        <h1 className="display-4 fw-bold">Build Faster with Modern Cloud Tools</h1>
        <p className="lead text-muted mx-auto my-3" style={{ maxWidth: '600px' }}>
          Deploy scalable web applications, automate workflows, and monitor performance from one unified developer dashboard.
        </p>
        <Button variant="primary" size="lg" href="#features">
          Get Started Free
        </Button>
      </Container>
    </section>
  );
}