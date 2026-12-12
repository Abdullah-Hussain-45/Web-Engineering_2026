const testimonialsData = [
  { id: "t1", name: "Ayesha Khan", quote: "Fastest delivery I have ever experienced!" },
  { id: "t2", name: "Bilal Ahmed", quote: "The mechanical keyboard build quality is top-notch." },
  { id: "t3", name: "Sara Tariq", quote: "Great customer service and genuine products." },
  { id: "t4", name: "Usman Ali", quote: "Prices are very reasonable compared to local markets." },
  { id: "t5", name: "Zainab Raza", quote: "The USB-C hub works seamlessly with my laptop." },
  { id: "t6", name: "Hamza Sheikh", quote: "Will definitely order my next monitor from here." }
];

function TestimonialCard({ quote, name }) {
  return (
    <blockquote className="testimonial-card">
      <p>"{quote}"</p>
      <footer>— <strong>{name}</strong></footer>
    </blockquote>
  );
}

export default function Testimonials() {
  return (
    <section>
      <h2>Customer Testimonials</h2>
      <div className="testimonials-grid">
        {testimonialsData.map((item) => (
          <TestimonialCard
            key={item.id}
            quote={item.quote}
            name={item.name}
          />
        ))}
      </div>
    </section>
  );
}