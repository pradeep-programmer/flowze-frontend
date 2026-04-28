import { FaBolt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer style={{
      background: "linear-gradient(135deg, #0f0f0f, #1a1a2e)",
      borderTop: "1px solid #2d2d5e",
      padding: "50px 30px 25px",
      marginTop: "60px"
    }}>
      <div style={{
        maxWidth: "1200px", margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "40px", marginBottom: "40px"
      }}>
        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "15px" }}>
            <div style={{
              width: "30px", height: "30px",
              background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
              borderRadius: "8px",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <FaBolt color="white" size={14} />
            </div>
            <span style={{
              fontSize: "20px", fontWeight: "800",
              background: "linear-gradient(135deg, #a78bfa, #ffffff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>FlowZE</span>
          </div>
          <p style={{ color: "#718096", fontSize: "13px", lineHeight: "1.6" }}>
            Premium shopping experience. Fast delivery, best prices, top quality products.
          </p>
        </div>

        {[
          { title: "SHOP", links: ["All Products", "New Arrivals", "Best Sellers", "Deals"] },
          { title: "SUPPORT", links: ["Contact Us", "Track Order", "Returns", "FAQ"] },
          { title: "COMPANY", links: ["About Us", "Careers", "Privacy Policy", "Terms"] },
        ].map((section) => (
          <div key={section.title}>
            <h4 style={{ color: "#a78bfa", fontSize: "13px", fontWeight: "700", marginBottom: "15px", letterSpacing: "1px" }}>
              {section.title}
            </h4>
            {section.links.map((link) => (
              <p key={link} style={{
                color: "#718096", fontSize: "13px",
                marginBottom: "8px", cursor: "pointer",
                transition: "color 0.2s"
              }}
                onMouseEnter={e => e.target.style.color = "#a78bfa"}
                onMouseLeave={e => e.target.style.color = "#718096"}
              >
                {link}
              </p>
            ))}
          </div>
        ))}
      </div>

      <div style={{
        borderTop: "1px solid #2d2d5e",
        paddingTop: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap", gap: "10px"
      }}>
        <p style={{ color: "#718096", fontSize: "13px" }}>
          © 2026 FlowZE. All rights reserved.
        </p>
        <p style={{ color: "#718096", fontSize: "13px" }}>
          Made with 💜 by Pradeep
        </p>
      </div>
    </footer>
  );
};

export default Footer;