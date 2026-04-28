const Loader = () => {
  return (
    <div style={{
      display: "flex", flexDirection: "column",
      justifyContent: "center", alignItems: "center",
      height: "200px", gap: "15px"
    }}>
      <div style={{
        width: "50px", height: "50px",
        border: "3px solid #2d2d5e",
        borderTop: "3px solid #7c3aed",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
        boxShadow: "0 0 15px rgba(124,58,237,0.3)"
      }} />
      <p style={{ color: "#718096", fontSize: "14px" }}>Loading...</p>
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Loader;