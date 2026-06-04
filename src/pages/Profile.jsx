import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { reviews, apartments } from "../data/mockData";
import ReviewDialog from "../components/ReviewDialog";
import StarRating from "../components/StarRating";
import Navbar from "../components/Navbar";

export default function Profile() {
  const { user } = useAuth();
  const [, forceUpdate] = useState(0);
  const [editingReview, setEditingReview] = useState(null);

  const myReviews = reviews.filter((r) => r.userId === user.name || r.userId === user.id);

  function handleDelete(reviewId) {
    const i = reviews.findIndex((r) => r.id === reviewId);
    if (i !== -1) reviews.splice(i, 1);
    forceUpdate((n) => n + 1);
  }

  function handleEdit(review) {
    setEditingReview(review);
  }

  function handleSaveEdit({ rating, body }) {
    const review = reviews.find((r) => r.id === editingReview.id);
    if (review) {
      review.rating = rating;
      review.body = body;
    }
    setEditingReview(null);
    forceUpdate((n) => n + 1);
  }

  const initials = user.name
    ? user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  return (
    <div className="page">
      <Navbar />
      <main className="main-content">
        <Link to="/dashboard" className="back-link">← Back to apartments</Link>

        <div className="profile-header-card">
          <div className="avatar avatar-large">{initials}</div>
          <div className="profile-info">
            <h1>{user.name}</h1>
            <p>{user.email}</p>
          </div>
          <div className="profile-stats">
            <div className="stat">
              <span className="stat-number">{myReviews.length}</span>
              <span className="stat-label">REVIEWS</span>
            </div>
          </div>
        </div>

        <h2 className="section-title">Your Reviews</h2>

        {myReviews.length === 0 ? (
          <div className="empty-state">
            You haven't written any reviews yet.{" "}
            <Link to="/dashboard">Find an apartment</Link> to review.
          </div>
        ) : (
          <div className="profile-reviews">
            {myReviews.map((r) => {
              const apt = apartments.find((a) => a.id === r.aptId);
              return (
                <div key={r.id} className="profile-review-card">
                  <div className="profile-review-top">
                    <div>
                      <h3 className="profile-review-apt">{apt ? apt.name : "Unknown"}</h3>
                      <StarRating rating={r.rating} />
                    </div>
                    <div className="profile-review-actions">
                      <Link to={`/apartment/${r.aptId}`} className="btn-ghost btn-small">View</Link>
                      <button className="btn-secondary btn-small" onClick={() => handleEdit(r)}>Edit</button>
                      <button className="btn-danger btn-small" onClick={() => handleDelete(r.id)}>Delete</button>
                    </div>
                  </div>
                  <p className="profile-review-body">
                    {r.body.length > 160 ? r.body.slice(0, 160) + "..." : r.body}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {editingReview && (
        <div className="modal-overlay" onClick={() => setEditingReview(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <ReviewDialog
              title="Edit Review"
              submitLabel="Save Changes"
              initialRating={editingReview.rating}
              initialBody={editingReview.body}
              onClose={() => setEditingReview(null)}
              onSubmit={handleSaveEdit}
            />
          </div>
        </div>
      )}
    </div>
  );
}
