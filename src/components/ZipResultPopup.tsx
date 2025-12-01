import React from "react";

interface PopupProps {
  visible: boolean;
  onClose: () => void;
  zipCode?: string;
  address?: string;
  error?: string;
}

export default function ZipResultPopup({
  visible,
  onClose,
  zipCode,
  address,
  error
}: PopupProps) {
  if (!visible) return null;

  return (
    <div style={overlayStyles}>
      <div style={popupStyles}>
        <h2 style={{ marginBottom: "10px" }}>Collection Center Info</h2>

        {error && (
          <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>
        )}

        {!error && address && (
          <div>
            <p><strong>ZIP Code:</strong> {zipCode}</p>
            <p><strong>Address:</strong></p>
            <p>{address}</p>
          </div>
        )}

        <button
          onClick={onClose}
          style={{
            padding: "10px 20px",
            marginTop: "20px",
            borderRadius: "6px",
            border: "none",
            background: "#333",
            color: "white",
            cursor: "pointer"
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}

const overlayStyles = {
  position: "fixed" as const,
  inset: 0,
  background: "rgba(0,0,0,0.45)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backdropFilter: "blur(2px)",
  zIndex: 9999
};

const popupStyles = {
  width: "350px",
  background: "white",
  padding: "20px 30px",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  textAlign: "center"
};
