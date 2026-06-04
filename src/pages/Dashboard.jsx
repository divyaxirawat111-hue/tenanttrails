import { useState } from "react";
import { Link } from "react-router-dom";
import { apartments } from "../data/mockData";
import StarRating from "../components/StarRating";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [neighbourhood, setNeighbourhood] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  const neighbourhoods = ["All", ...new Set(apartments.map((a) => a.neighbourhood))];

  const filtered = apartments
    .filter((a) => {
      const q = search.toLowerCase();
      const matchSearch =
        a.name.toLowerCase().includes(q) ||
        a.address.toLowerCase().includes(q) ||
        a.neighbourhood.toLowerCase().includes(q);
      const matchNeighbourhood =
        neighbourhood === "All" || a.neighbourhood === neighbourhood;
      return matchSearch && matchNeighbourhood;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.averageRating - a.averageRating;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div className="page">
      <Navbar />
      <main className="main-content">
        <div className="dashboard-header">
          <h1>Find your next apartment</h1>
          <p>Real reviews from real tenants in Halifax</p>
        </div>

        <div className="filters-bar">
          <input
            className="search-input"
            type="text"
            placeholder="Search by address or neighbourhood..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="filter-select"
            value={neighbourhood}
            onChange={(e) => setNeighbourhood(e.target.value)}
          >
            {neighbourhoods.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
          <select
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Sort: Name</option>
            <option value="rating">Sort: Rating</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">No apartments match your search.</div>
        ) : (
          <div className="apt-grid">
            {filtered.map((apt) => (
              <Link to={`/apartment/${apt.id}`} key={apt.id} className="apt-card-link">
                <div className="apt-card">
                  <div className="apt-card-img">
                    <span className="apt-card-initials">
                      {apt.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                  <div className="apt-card-body">
                    <h2 className="apt-card-name">{apt.name}</h2>
                    <p className="apt-card-address">
                      📍 {apt.address} · {apt.neighbourhood}
                    </p>
                    <p className="apt-card-desc">{apt.description}</p>
                    <div className="apt-card-footer">
                      <StarRating rating={apt.averageRating} />
                      <span className="apt-card-rating">{apt.averageRating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
