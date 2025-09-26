import React from "react";

const DetailGlasses = ({ selected }) => {
  if (!selected) return null;

  const src = selected.url.startsWith("/img")
    ? selected.url
    : selected.url.replace("./glassesImage", "/img");

  return (
    <div
      className="position-relative d-inline-block shadow-sm"
      style={{
        width: 260,
        borderRadius: 8,
        overflow: "hidden",
      }}
    >
      <img
        src="/img/model.jpg"
        alt="model"
        className="d-block w-100"
        style={{ display: "block" }}
      />

      <img
        src={src}
        alt={selected.name}
        className="position-absolute"
        style={{
          top: 66,
          left: 54,
          width: 160,
          opacity: 0.88,
          mixBlendMode: "multiply",
          filter: "saturate(0.95)",
        }}
      />

      <div
        className="text-start"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          padding: "10px 12px",
          color: "#fff",
          background:
            "linear-gradient(90deg, rgba(243,156,18,.90) 0%, rgba(243,156,18,.78) 60%, rgba(243,156,18,.55) 100%)",
          backdropFilter: "blur(1px)",
        }}
      >
        <div
          className="fw-bold text-uppercase"
          style={{ color: "blue", letterSpacing: ".3px", fontSize: "0.95rem" }}
        >
          {selected.name}
        </div>
        <div className="small" style={{ opacity: 0.9 }}>
          ${selected.price}
        </div>
        <div className="small" style={{ lineHeight: 1.25 }}>
          {selected.desc}
        </div>
      </div>
    </div>
  );
};

export default DetailGlasses;
