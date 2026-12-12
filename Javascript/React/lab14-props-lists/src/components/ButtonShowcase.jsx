import Button from "./Button";

export default function ButtonShowcase() {
  return (
    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
      <Button variant="primary" size="sm">1. Primary Small</Button>
      <Button variant="primary" size="md">2. Primary Medium</Button>
      <Button variant="primary" size="lg">3. Primary Large</Button>
      <Button variant="secondary" size="md">4. Secondary</Button>
      <Button variant="danger" size="md">5. Danger</Button>
      <Button variant="primary" disabled>6. Disabled</Button>
      <Button variant="secondary" icon="🛒">7. With Icon</Button>
      <Button variant="danger" icon="🗑️" onClick={() => alert("Deleted!")} type="button">
        8. Icon + ...rest onClick
      </Button>
    </div>
  );
}