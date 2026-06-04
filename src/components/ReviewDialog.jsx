import { useState } from "react";

export default function ReviewDialog({ onClose, onSubmit, initialRating = 0, initialBody = "", title = "Write a Review", submitLabel = "Submit Review" }) {
  const [rating, setRating] = useState(initialRating);
  const [hovered, setHovered] = useState(0);
  const [body, setBody] = useState(initialBody);

  function handleSubmit() {
    if (rating === 0 || !body.trim()) return;
    onSubmit({ rating, body });
    onClose();
  }

  return (
    <div>
      <div className="modal-dialog-header">
        <h2 className="modal-title">{title}</h2>
        <button className="modal-close" onClick={onClose}>✕</button>
      </div>

      <div className="modal-field">
        <label className="modal-label">Your rating</label>
        <div className="star-input">
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className={n <= (hovered || rating) ? "star-filled star-clickable" : "star-empty star-clickable"}
              onClick={() => setRating(n)}
              onMouseEnter={() => setHovered(n)}
              onMouseLeave={() => setHovered(0)}
            >
              {n <= (hovered || rating) ? "★" : "☆"}
            </span>
          ))}
        </div>
        {rating > 0 && <span className="rating-label">{rating} of 5</span>}
      </div>

      <div className="modal-field">
        <label className="modal-label">Your review</label>
        <textarea
          className="modal-textarea"
          placeholder="What was your experience living here? Cover maintenance, responsiveness, noise, pests, deposit handling, and anything future tenants should know."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={5}
        />
      </div>

      <div className="modal-footer">
        <button className="btn-secondary" onClick={onClose}>Cancel</button>
        <button
          className="btn-primary"
          onClick={handleSubmit}
          disabled={rating === 0 || !body.trim()}
        >
          {submitLabel}
        </button>
      </div>
    </div>
  );
}
