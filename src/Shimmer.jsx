const Shimmer = () => {
  return (
    <div className="restrocontainer">
      {Array(8)
        .fill("")
        .map((_, index) => (
          <div className="res-card shimmer-card" key={index}>
            <div className="res-card-img shimmer-img"></div>

            <h3 className="shimmer-text"></h3>
            <h4 className="shimmer-text short"></h4>
            <h5 className="shimmer-text xshort"></h5>
          </div>
        ))}
    </div>
  );
};

export default Shimmer;
