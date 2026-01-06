import React, { useEffect, useState, Suspense } from "react";
import RestroCard from "./RestroCard";
import Shimmer from "./Shimmer";
import "./ProductList.css";

const TopRatedButton = React.lazy(() =>
  import("remoteApp/TopRatedButton")
);

const ProductList = ({onSelect}) => {
  const [restoCard, setRestroCard] = useState([]);
  const [filteredData, setFilterdData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const res = await fetch("https://namastedev.com/api/v1/listRestaurants");
        const data = await res.json();

        const restaurants =
          data?.data?.data?.cards?.[1]?.card?.card?.gridElements
            ?.infoWithStyle?.restaurants || [];

        setRestroCard(restaurants);
        setFilterdData(restaurants);
      } catch (error) {
        console.log(error);
      }
    };

    fetchApi();
  }, []);

  if (restoCard.length === 0) {
    return <Shimmer />;
  }

  // ✅ Always filter from original list
  function topRated() {
    const filterdata = restoCard.filter((e) => {
      const rating = parseFloat(e.info.avgRating);
      return !isNaN(rating) && rating >= 4.5;
    });
    setFilterdData(filterdata);
  }

  function searchCards() {
    const query = searchQuery.toLowerCase();
    const searchResult = restoCard.filter((e) =>
      e.info.name.toLowerCase().includes(query)
    );
    setFilterdData(searchResult);
  }

  return (
    <div className="body">
      <div className="filter">
        <Suspense fallback={<div>Loading filter...</div>}>
          <TopRatedButton onClick={topRated} />
        </Suspense>
      </div>

      <div className="search-container">
        <input
          className="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Enter your favorite food"
        />
        <button className="search-btn" onClick={searchCards}>
          Search
        </button>
      </div>

      <div className="restrocontainer">
        {filteredData.map((restro) => (
          <div
            key={restro.info.id}
            onClick={() => onSelect?.(restro.info.id)}
            style={{ cursor: "pointer" }}
          >
            <RestroCard restro={restro} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
