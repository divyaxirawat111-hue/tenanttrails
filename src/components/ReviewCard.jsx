import StarRating from "./StarRating";

export default function ReviewCard({ rating, body, date, author, onDelete, onEdit }) {
  const initials = author
    ? author.slice(0, 2).toUpperCase()
    : "?";

  return (
    <div className="review-card">
      <div className="review-header">
        <div className="review-author-row">
          <div className="avatar-small">{initials}</div>
          <div>
            <span className="review-author">{author}</span>
            <span className="review-date">{date}</span>
          </div>
        </div>
        <StarRating rating={rating} />
      </div>
      <p className="review-body">{body}</p>
      {(onEdit || onDelete) && (
        <div className="review-actions">
          {onEdit && (
            <button className="btn-secondary btn-small" onClick={onEdit}>
              Edit
            </button>
          )}
          {onDelete && (
            <button className="btn-danger btn-small" onClick={onDelete}>
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
}
