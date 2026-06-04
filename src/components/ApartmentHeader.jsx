import StarRating from "./StarRating";

export default function ApartmentHeader({ apartment }) {
  return (
    <div className="apt-detail-header">
      <div className="apt-detail-info">
        <h1 className="apt-detail-name">{apartment.name}</h1>
        <p className="apt-detail-address">
          📍 {apartment.address} · {apartment.neighbourhood}
        </p>
        <p className="apt-detail-desc">{apartment.description}</p>
      </div>
      <div className="apt-detail-rating-box">
        <span className="apt-big-rating">{apartment.averageRating}</span>
        <StarRating rating={apartment.averageRating} />
      </div>
    </div>
  );
}
