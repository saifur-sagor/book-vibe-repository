import React from "react";
import bookImage from "../../assets/81me-ud-V63-L-AC-UF1000-1000-QL80.jpg";

const Banner = () => {
  return (
    <div className="flex justify-between items-center p-5 bg-gray-200 rounded-xl">
      <div className="space-y-4">
        <h1 className="font-bold text-4xl">
          Books to freshen up <br /> your bookshelf
        </h1>
        <button className="btn btn-primary">View more</button>
      </div>
      <div>
        <img src={bookImage} className="h-[400px] w-[280px]" />
      </div>
    </div>
  );
};

export default Banner;
