import Navbar from "../../Components/Navbar";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <div style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem",
        textAlign: "center",
        background: "var(--color-bg)",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)"
      }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem", color: "var(--color-primary)" }}>Our Services</h1>
        <p style={{ fontSize: "1.2rem", maxWidth: "600px", marginBottom: "2rem", color: "var(--color-text-soft)" }}>
          We offer high-quality tour options, customized packages, and reliable airport transfers across Sri Lanka. This section is currently being updated with our latest offerings.
        </p>
        <Link href="/" style={{
          padding: "0.75rem 1.5rem",
          background: "var(--color-primary)",
          color: "#fff",
          borderRadius: "var(--radius-sm)",
          textDecoration: "none",
          fontWeight: "500",
          transition: "opacity 0.2s"
        }}>
          Back to Home
        </Link>
      </div>
    </>
  );
}
