import React, { useState } from "react";
import { listGlasses } from "./dataListGlasses";
import ListGlasses from "./ListGlasses";
import DetailGlasses from "./detailGlasses";

const GlassesShop = () => {
  const [selected, setSelected] = useState(listGlasses[0]);

  return (
    <div className="container-fluid p-0">
      <div className="position-relative text-center text-white py-4 mb-4">
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50" />
        <h2 className="position-relative m-0 text-uppercase fw-bold">
          Try Glasses App Online
        </h2>
      </div>

      <div className="container">
        <div className="row justify-content-center g-4">
          <div className="col-12 col-md-5 d-flex justify-content-center">
            <DetailGlasses selected={selected} />
          </div>
          <div className="col-12 col-md-5 d-flex justify-content-center">
            <img
              src="/img/model.jpg"
              alt="model"
              className="img-fluid rounded"
              style={{ width: 260 }}
            />
          </div>
          <div className="col-12">
            <div className="bg-light bg-opacity-75 p-3 rounded shadow-sm">
              <ListGlasses list={listGlasses} onSelect={setSelected} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlassesShop;
