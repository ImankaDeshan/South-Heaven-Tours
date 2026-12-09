import Navbar from "../../Components/Navbar";
import Link from "next/link";

export default function ReviewsPage() {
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
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem", color: "var(--color-primary)" }}>Customer Reviews</h1>
        <p style={{ fontSize: "1.2rem", maxWidth: "600px", marginBottom: "2rem", color: "var(--color-text-soft)" }}>
          See what our clients say about us. We pride ourselves on offering outstanding hospitality and comfort. This section is currently being updated.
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
