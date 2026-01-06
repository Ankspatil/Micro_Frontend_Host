//Restro card
  //Img
  //Name, StarRating, cusine, deleveryTime
import "./RestroCard.css";

  const RestroCard = ({ restro }) => {

 const { name, cuisines, avgRating, cloudinaryImageId, sla } = restro.info;
  const { deliveryTime } = sla;
      return (
    <div className="res-card">
      <img
        className="res-log"
        src={`https://media-assets.swiggy.com/swiggy/image/upload/${cloudinaryImageId}`}
        alt="reslogo"
      />
      <h3>{name}</h3>
      <h4>{cuisines?.join(", ")}</h4>
      <h4>{avgRating} stars</h4>
      <h4>{deliveryTime} mins</h4>
    </div>
  );
};
export default RestroCard ;