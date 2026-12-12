import { Container, Nav } from 'react-bootstrap';


export default function Footer() {
  return (
    <footer id="contact" className="bg-dark text-light py-4 mt-5">
      <Container className="d-flex flex-column flex-md-row justify-content-between align-items-center">
        <p className="mb-2 mb-md-0">© 2026 NovaTech Inc. All rights reserved.</p>
        <Nav>
          <Nav.Link href="#privacy" className="text-light">Privacy</Nav.Link>
          <Nav.Link href="#terms" className="text-light">Terms</Nav.Link>
          <Nav.Link href="#support" className="text-light">Support</Nav.Link>
        </Nav>
      </Container>
    </footer>
  );
}