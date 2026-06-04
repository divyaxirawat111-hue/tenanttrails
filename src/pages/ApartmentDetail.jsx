import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { apartments, reviews } from "../data/mockData";
import { useAuth } from "../context/AuthContext";
import ApartmentHeader from "../components/ApartmentHeader";
import AISummary from "../components/AISummary";
import ReviewCard from "../components/ReviewCard";
import ReviewDialog from "../components/ReviewDialog";
import Navbar from "../components/Navbar";

export default function ApartmentDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [showReview, setShowReview] = useState(false);
  const [, forceUpdate] = useState(0);

  const apt = apartments.find((a) => a.id === Number(id));

  if (!apt) {
    return (
      <div className="page">
        <Navbar />
        <main className="main-content">
          <p>Apartment not found.</p>
          <Link to="/dashboard">← Back to apartments</Link>
        </main>
      </div>
    );
  }

  const aptReviews = reviews.filter((r) => r.aptId === apt.id);

  function handleSubmitReview({ rating, body }) {
    const newReview = {
      id: Date.now(),
      aptId: apt.id,
      userId: user.name,
      rating,
      body,
      date: new Date().toISOString().split("T")[0],
    };
    reviews.push(newReview);
    forceUpdate((n) => n + 1);
  }

  return (
    <div className="page">
      <Navbar />
      <main className="main-content">
        <Link to="/dashboard" className="back-link">← Back to all apartments</Link>

        <div className="detail-layout">
          <div className="detail-main">
            <ApartmentHeader apartment={apt} />

            {apt.aiSummary && (
              <AISummary summary={apt.aiSummary} issues={apt.aiIssues} />
            )}

            <div className="reviews-section">
              <div className="reviews-header">
                <h2>Reviews ({aptReviews.length})</h2>
                <button className="btn-outline" onClick={() => setShowReview(true)}>
                  + Write a Review
                </button>
              </div>

              {aptReviews.length === 0 ? (
                <div className="empty-state">No reviews yet. Be the first!</div>
              ) : (
                aptReviews.map((r) => (
                  <ReviewCard
                    key={r.id}
                    rating={r.rating}
                    body={r.body}
                    date={r.date}
                    author={r.userId}
                  />
                ))
              )}
            </div>
          </div>

          <div className="detail-sidebar">
            <div className="sidebar-card">
              <h3>Property Info</h3>
              <div className="property-info-row">
                <span>Landlord</span><span>{apt.landlord}</span>
              </div>
              <div className="property-info-row">
                <span>Units</span><span>{apt.units}</span>
              </div>
              <div className="property-info-row">
                <span>Year built</span><span>{apt.yearBuilt}</span>
              </div>
              <div className="property-info-row">
                <span>Neighbourhood</span><span>{apt.neighbourhood}</span>
              </div>
            </div>

            <div className="sidebar-card">
              <button className="btn-primary btn-full" onClick={() => setShowReview(true)}>
                Write a Review
              </button>
            </div>
          </div>
        </div>
      </main>

      {showReview && (
        <div className="modal-overlay" onClick={() => setShowReview(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <ReviewDialog
              onClose={() => setShowReview(false)}
              onSubmit={handleSubmitReview}
            />
          </div>
        </div>
      )}
    </div>
  );
}
