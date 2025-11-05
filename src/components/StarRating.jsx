import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

function StarRating({ rating }) {
  // ✅ Ensure rating is always a number
  const ratingValue =
    typeof rating === "object" ? rating.rate : Number(rating) || 4;

  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (ratingValue >= i) {
      stars.push(<FaStar key={i} className="text-yellow-500" />);
    } else if (ratingValue >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} className="text-yellow-500" />);
    } else {
      stars.push(<FaRegStar key={i} className="text-yellow-500" />);
    }
  }

  return <div className="flex">{stars}</div>;
}

export default StarRating;
