import React from "react";

const ListGlasses = ({ list, onSelect }) => {
  return (
    <div className="row g-2 justify-content-center">
      {list.map((g) => {
        const src = g.url.startsWith("/img")
          ? g.url
          : g.url.replace("./glassesImage", "/img");
        return (
          <div key={g.id} className="col-4 col-sm-3 col-md-2 col-lg-1">
            <button
              className="btn p-1 w-100 bg-white border rounded"
              onClick={() => onSelect(g)}
              title={g.name}
            >
              <img src={src} alt={g.name} className="img-fluid" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ListGlasses;
