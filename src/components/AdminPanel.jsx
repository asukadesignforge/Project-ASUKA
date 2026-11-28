import { useEffect, useState } from "react";

export default function AdminPanel({ open, onClose }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [loggedIn, setLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("testimonials");

  const [testimonials, setTestimonials] = useState([]);
  const [designs, setDesigns] = useState([]);
const [loadingDesigns, setLoadingDesigns] = useState(false);

const [title, setTitle] = useState("");
const [category, setCategory] = useState("uiux");
const [figmaUrl, setFigmaUrl] = useState("");
const [imageUrl, setImageUrl] = useState("");
const [posterUrl, setPosterUrl] = useState("");

const [uploading, setUploading] = useState(false);
const [portfolioError, setPortfolioError] = useState("");
  const [loadingTestimonials, setLoadingTestimonials] = useState(false);

  const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  // ----------------------------------------
  // ADMIN LOGIN
  // ----------------------------------------

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!password.trim()) {
      setError("Please enter the admin password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/api/admin/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid admin password"
        );
      }

      localStorage.setItem("adminToken", data.token);

      setPassword("");
      setLoggedIn(true);

    } catch (error) {
      console.error("Admin login error:", error);
      setError(error.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  // ----------------------------------------
  // FETCH ALL TESTIMONIALS
  // ----------------------------------------

  const fetchTestimonials = async () => {
    try {
      setLoadingTestimonials(true);

      const token = localStorage.getItem("adminToken");

      const response = await fetch(
        `${API_BASE_URL}/api/testimonials/admin`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("adminToken");
        setLoggedIn(false);
        setError("Admin session expired. Please login again.");
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to fetch testimonials");
      }

      const data = await response.json();

      setTestimonials(data);

    } catch (error) {
      console.error(
        "Error fetching admin testimonials:",
        error
      );

      setError(error.message);

    } finally {
      setLoadingTestimonials(false);
    }
  };

  const fetchDesigns = async () => {
  try {
    setLoadingDesigns(true);
    setPortfolioError("");

    const response = await fetch(
      `${API_BASE_URL}/api/designs`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch designs");
    }

    const data = await response.json();

    setDesigns(data);
  } catch (error) {
    console.error("Error fetching designs:", error);
    setPortfolioError(error.message);
  } finally {
    setLoadingDesigns(false);
  }
};

const handleUploadDesign = async (e) => {
  e.preventDefault();

  setPortfolioError("");

  if (!title.trim()) {
    setPortfolioError("Title is required.");
    return;
  }

  if (!/^https?:\/\//i.test(imageUrl.trim())) {
    setPortfolioError("Please paste a valid image link (https://...).");
    return;
  }

  if (category === "uiux" && !figmaUrl.trim()) {
    setPortfolioError(
      "Figma URL is required for UI/UX designs."
    );
    return;
  }

  if (
    category !== "uiux" &&
    posterUrl.trim() &&
    !/^https?:\/\//i.test(posterUrl.trim())
  ) {
    setPortfolioError("Poster image link must be a valid link (https://...).");
    return;
  }

  try {
    setUploading(true);

    const token = localStorage.getItem("adminToken");


    const response = await fetch(
      `${API_BASE_URL}/api/designs`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title.trim(),
          category,
          imageUrl: imageUrl.trim(),
          posterUrl: category === "uiux" ? "" : posterUrl.trim(),
          figmaUrl: figmaUrl.trim(),
        }),
      }
    );

    const data = await response.json();

    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("adminToken");
      setLoggedIn(false);
      throw new Error(
        "Admin session expired. Please login again."
      );
    }

    if (!response.ok) {
      throw new Error(
        data.message || "Failed to upload design"
      );
    }

    // Clear form
    setTitle("");
    setCategory("uiux");
    setFigmaUrl("");
    setImageUrl("");
    setPosterUrl("");

    // Reload portfolio
    await fetchDesigns();
    window.dispatchEvent(
  new Event("portfolioUpdated")
);


    alert("Design uploaded successfully!");

  } catch (error) {
    console.error("Design upload error:", error);
    setPortfolioError(error.message);
  } finally {
    setUploading(false);
  }
};

const deleteDesign = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this design?"
  );

  if (!confirmed) {
    return;
  }

  try {
    const token = localStorage.getItem("adminToken");

    const response = await fetch(
      `${API_BASE_URL}/api/designs/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("adminToken");
      setLoggedIn(false);
      throw new Error(
        "Admin session expired. Please login again."
      );
    }

    if (!response.ok) {
      throw new Error(
        data.message || "Failed to delete design"
      );
    }

    setDesigns((current) =>
      current.filter((design) => design.id !== id)
    );
    window.dispatchEvent(
  new Event("portfolioUpdated")
);

  } catch (error) {
    console.error("Delete design error:", error);
    alert(error.message);
  }
};

  // ----------------------------------------
  // LOAD TESTIMONIALS AFTER LOGIN
  // ----------------------------------------

  useEffect(() => {
  if (!loggedIn) {
    return;
  }

  if (activeTab === "testimonials") {
    fetchTestimonials();
  }

  if (activeTab === "portfolio") {
    fetchDesigns();
  }
}, [loggedIn, activeTab]);

  // ----------------------------------------
  // FEATURE / UNFEATURE
  // ----------------------------------------

  const toggleFeatured = async (id) => {
    try {
      const token = localStorage.getItem("adminToken");

      const response = await fetch(
        `${API_BASE_URL}/api/testimonials/${id}/featured`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update testimonial"
        );
      }

      setTestimonials((current) =>
        current.map((testimonial) =>
          testimonial._id === id
            ? data.testimonial
            : testimonial
        )
      );

      window.dispatchEvent(
  new Event("testimonialsUpdated")
);

    } catch (error) {
      alert(error.message);
    }
  };

  // ----------------------------------------
  // DELETE TESTIMONIAL
  // ----------------------------------------

  const deleteTestimonial = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this testimonial?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("adminToken");

      const response = await fetch(
        `${API_BASE_URL}/api/testimonials/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete testimonial"
        );
      }

      setTestimonials((current) =>
        current.filter(
          (testimonial) => testimonial._id !== id
        )
      );

      window.dispatchEvent(
  new Event("testimonialsUpdated")
);

    } catch (error) {
      alert(error.message);
    }
  };

  // ----------------------------------------
  // LOGOUT
  // ----------------------------------------

  const handleLogout = () => {
    localStorage.removeItem("adminToken");

    setLoggedIn(false);
    setPassword("");
    setError("");
    setTestimonials([]);
  };

  // ----------------------------------------
  // CLOSE
  // ----------------------------------------

  const handleClose = () => {
    setError("");
    onClose();
  };

  if (!open) {
    return null;
  }

  return (
    <div className="admin-overlay">

      <div className="admin-panel">

        {!loggedIn ? (
          // ==================================
          // LOGIN SCREEN
          // ==================================
          <div className="admin-login-box">

            <button
              type="button"
              className="admin-close"
              onClick={handleClose}
            >
              ×
            </button>

            <div className="admin-eyebrow">
              ADMIN ACCESS
            </div>

            <h2>Welcome back.</h2>

            <p className="admin-description">
              Enter the administrator password to continue.
            </p>

            <form onSubmit={handleLogin}>

              <label htmlFor="admin-password">
                Password
              </label>

              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter admin password"
                autoFocus
              />

              {error && (
                <div className="admin-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="admin-login-button"
                disabled={loading}
              >
                {loading ? "CHECKING..." : "LOGIN →"}
              </button>

            </form>
          </div>

        ) : (
          // ==================================
          // ADMIN DASHBOARD
          // ==================================
          <div className="admin-dashboard">

            <div className="admin-dashboard-header">

              <div>
                <div className="admin-eyebrow">
                  ASUKA DESIGNFORGE
                </div>

                <h2>Admin Panel</h2>
              </div>

              <div className="admin-header-actions">

                <button
                  type="button"
                  onClick={handleLogout}
                  className="admin-logout"
                >
                  LOGOUT
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="admin-close"
                >
                  ×
                </button>

              </div>

            </div>

            {/* TABS */}

            <div className="admin-tabs">

              <button
                type="button"
                className={
                  activeTab === "testimonials"
                    ? "admin-tab active"
                    : "admin-tab"
                }
                onClick={() =>
                  setActiveTab("testimonials")
                }
              >
                TESTIMONIALS
              </button>

              <button
                type="button"
                className={
                  activeTab === "portfolio"
                    ? "admin-tab active"
                    : "admin-tab"
                }
                onClick={() =>
                  setActiveTab("portfolio")
                }
              >
                PORTFOLIO
              </button>

            </div>

            {/* CONTENT */}

            {activeTab === "testimonials" ? (

              <div className="admin-content">

                <div className="admin-section-heading">

                  <div>
                    <div className="admin-eyebrow">
                      REVIEWS
                    </div>

                    <h3>Testimonials</h3>
                  </div>

                  <div className="admin-count">
                    {testimonials.length} TOTAL
                  </div>

                </div>

                {loadingTestimonials ? (

                  <div className="admin-loading">
                    LOADING TESTIMONIALS...
                  </div>

                ) : testimonials.length === 0 ? (

                  <div className="admin-empty">
                    No testimonials found.
                  </div>

                ) : (

                  <div className="admin-testimonial-list">

                    {testimonials.map((testimonial) => (

                      <div
                        className="admin-testimonial"
                        key={testimonial._id}
                      >

                        <div className="admin-testimonial-info">

                          <div className="admin-testimonial-top">

                            <strong>
                              {testimonial.name}
                            </strong>

                            {testimonial.featured && (
                              <span className="featured-badge">
                                FEATURED
                              </span>
                            )}

                          </div>

                          {testimonial.designation && (
                            <div className="admin-designation">
                              {testimonial.designation}
                            </div>
                          )}

                          <p>
                            "{testimonial.message}"
                          </p>

                        </div>

                        <div className="admin-testimonial-actions">

                          <button
                            type="button"
                            onClick={() =>
                              toggleFeatured(
                                testimonial._id
                              )
                            }
                          >
                            {testimonial.featured
                              ? "UNFEATURE"
                              : "FEATURE"}
                          </button>

                          <button
                            type="button"
                            className="delete-action"
                            onClick={() =>
                              deleteTestimonial(
                                testimonial._id
                              )
                            }
                          >
                            DELETE
                          </button>

                        </div>

                      </div>

                    ))}

                  </div>

                )}

              </div>

            ) : (

              // ==================================
              // PORTFOLIO TAB
              // ==================================

              <div className="admin-content">

                <div className="admin-section-heading">

                  <div>
                    <div className="admin-eyebrow">
                      WORK
                    </div>

                    <h3>Portfolio</h3>
                  </div>

                </div>

                <div className="admin-content">

  {/* ==================================
      ADD DESIGN
  ================================== */}

  <div className="admin-section-heading">

    <div>
      <div className="admin-eyebrow">
        WORK
      </div>

      <h3>Add New Design</h3>
    </div>

    <div className="admin-count">
      {designs.length} / 20 DESIGNS
    </div>

  </div>

  <form
    className="admin-design-form"
    onSubmit={handleUploadDesign}
  >

    {/* TITLE */}

    <div className="admin-form-field">

      <label htmlFor="admin-design-title">
        Title
      </label>

      <input
        id="admin-design-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter design title"
      />

    </div>

    {/* CATEGORY */}

    <div className="admin-form-field">

      <label htmlFor="admin-design-category">
        Category
      </label>

      <select
        id="admin-design-category"
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);

          if (e.target.value !== "uiux") {
            setFigmaUrl("");
          } else {
            setPosterUrl("");
          }

          setPortfolioError("");
        }}
      >

        <option value="uiux">
          UI / UX
        </option>

        <option value="posters">
          POSTER
        </option>

        <option value="product">
          PRODUCT
        </option>

        <option value="system">
          DESIGN SYSTEM
        </option>

      </select>

    </div>

    {/* IMAGE */}

    <div className="admin-form-field">

      <label htmlFor="admin-design-image">
        Banner Image Link
      </label>

      <input
        id="admin-design-image"
        type="url"
        value={imageUrl}
        onChange={(e) => {
          setImageUrl(e.target.value);
          setPortfolioError("");
        }}
        placeholder="https://res.cloudinary.com/.../poster.jpg"
      />

      <small>
        Direct link to the image (host it on Cloudinary, ImgBB, etc.).
        Only this link is stored in the database.
      </small>

    </div>

    {/* POSTER IMAGE LINK (all types except UI/UX) */}

    {category !== "uiux" && (
      <div className="admin-form-field">

        <label htmlFor="admin-design-poster">
          Poster Image Link
        </label>

        <input
          id="admin-design-poster"
          type="url"
          value={posterUrl}
          onChange={(e) => {
            setPosterUrl(e.target.value);
            setPortfolioError("");
          }}
          placeholder="https://res.cloudinary.com/.../poster-full.png"
        />

        <small>
          Full-size image shown in the pop-up when a visitor clicks
          the card. Leave empty to reuse the banner image.
        </small>

      </div>
    )}

    {/* FIGMA URL */}

    {category === "uiux" && (
      <div className="admin-form-field">

        <label htmlFor="admin-design-figma">
          Figma URL
        </label>

        <input
          id="admin-design-figma"
          type="url"
          value={figmaUrl}
          onChange={(e) => setFigmaUrl(e.target.value)}
          placeholder="https://www.figma.com/..."
        />

        <small>
          Required for UI / UX projects.
        </small>

      </div>
    )}

    {portfolioError && (
      <div className="admin-error">
        {portfolioError}
      </div>
    )}

    <button
      type="submit"
      className="admin-upload-button"
      disabled={uploading}
    >
      {uploading
        ? "UPLOADING..."
        : "UPLOAD DESIGN →"}
    </button>

  </form>


  {/* ==================================
      EXISTING DESIGNS
  ================================== */}

  <div className="admin-section-heading admin-existing-heading">

    <div>
      <div className="admin-eyebrow">
        CURRENT WORK
      </div>

      <h3>Portfolio Items</h3>
    </div>

  </div>

  {loadingDesigns ? (

    <div className="admin-loading">
      LOADING PORTFOLIO...
    </div>

  ) : designs.length === 0 ? (

    <div className="admin-empty">
      No portfolio designs uploaded yet.
    </div>

  ) : (

    <div className="admin-design-list">

      {designs.map((design) => (

        <div
          className="admin-design-item"
          key={design.id}
        >

          <img
            src={
              /^https?:\/\//i.test(design.imageUrl)
                ? design.imageUrl
                : `${API_BASE_URL}${design.imageUrl}`
            }
            alt={design.title}
            className="admin-design-image"
          />

          <div className="admin-design-info">

            <div className="admin-design-top">

              <strong>
                {design.title}
              </strong>

              <span>
                {design.category === "uiux"
                  ? "UI / UX"
                  : design.category === "posters"
                  ? "POSTER"
                  : design.category === "product"
                  ? "PRODUCT"
                  : "DESIGN SYSTEM"}
              </span>

            </div>

            <div className="admin-design-meta">
              {design.source === "figma"
                ? "Figma"
                : "Local"}
            </div>

            {design.category === "uiux" &&
              design.figmaUrl && (
                <a
                  href={design.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="admin-figma-link"
                >
                  OPEN FIGMA ↗
                </a>
              )}

          </div>

          <button
            type="button"
            className="admin-delete-design"
            onClick={() =>
              deleteDesign(design.id)
            }
          >
            DELETE
          </button>

        </div>

      ))}

    </div>

  )}

</div>

              </div>

            )}

          </div>
        )}

      </div>

      <style>{`

      .admin-design-form {
  border: 1px solid var(--border, #333);
  padding: 24px;
  background: var(--bg-alt, #171717);
}

.admin-form-field {
  margin-bottom: 20px;
}

.admin-form-field label {
  display: block;
  margin-bottom: 8px;
  font-family: var(--mono, monospace);
  font-size: 10px;
  text-transform: uppercase;
}

.admin-form-field input,
.admin-form-field select {
  width: 100%;
  box-sizing: border-box;
  padding: 13px 14px;
  border: 1px solid var(--border, #444);
  background: transparent;
  color: var(--text, #fff);
  outline: none;
  font-family: var(--mono, monospace);
  font-size: 12px;
}

.admin-form-field select {
  width: 100%;
  box-sizing: border-box;
  padding: 13px 14px;
  border: 1px solid var(--border, #444);
  background: #171717;
  color: #fff;
  outline: none;
  font-family: var(--mono, monospace);
  font-size: 12px;
  cursor: pointer;
}

.admin-form-field select:focus {
  border-color: var(--accent-text, currentColor);
}

.admin-form-field select option {
  color: #000;
  background-color: #fff;
}

.admin-form-field input:focus,
.admin-form-field select:focus {
  border-color: var(--accent-text, currentColor);
}

.admin-form-field small {
  display: block;
  margin-top: 7px;
  color: var(--text-muted, #777);
  font-family: var(--mono, monospace);
  font-size: 9px;
}

.admin-upload-button {
  width: 100%;
  padding: 14px;
  border: 0;
  background: var(--accent, #fff);
  color: var(--accent-ink, #000);
  font-family: var(--mono, monospace);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.admin-upload-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.admin-existing-heading {
  margin-top: 45px;
}

.admin-design-list {
  display: flex;
  flex-direction: column;
  gap: 1px;
  background: var(--border, #333);
  border: 1px solid var(--border, #333);
}

.admin-design-item {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 15px;
  background: var(--bg-alt, #171717);
}

.admin-design-image {
  width: 110px;
  height: 75px;
  object-fit: cover;
  border: 1px solid var(--border, #333);
  flex-shrink: 0;
}

.admin-design-info {
  flex: 1;
  min-width: 0;
}

.admin-design-top {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.admin-design-top strong {
  font-family: var(--display, sans-serif);
  font-size: 16px;
  font-weight: 400;
  text-transform: uppercase;
}

.admin-design-top span {
  font-family: var(--mono, monospace);
  font-size: 9px;
  color: var(--text-muted, #888);
}

.admin-design-meta {
  margin-top: 5px;
  font-family: var(--mono, monospace);
  font-size: 9px;
  color: var(--text-muted, #777);
}

.admin-figma-link {
  display: inline-block;
  margin-top: 8px;
  color: var(--accent-text, currentColor);
  font-family: var(--mono, monospace);
  font-size: 9px;
  text-decoration: none;
}

.admin-delete-design {
  padding: 9px 12px;
  border: 1px solid var(--border, #444);
  background: transparent;
  color: #d9534f;
  font-family: var(--mono, monospace);
  font-size: 9px;
  cursor: pointer;
  flex-shrink: 0;
}

@media (max-width: 600px) {

  .admin-design-item {
    align-items: flex-start;
    flex-wrap: wrap;
  }

  .admin-design-image {
    width: 85px;
    height: 60px;
  }

  .admin-design-info {
    width: calc(100% - 110px);
  }

  .admin-delete-design {
    width: 100%;
  }

}

        .admin-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(0, 0, 0, 0.78);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          overflow-y: auto;
        }

        .admin-panel {
          width: min(1100px, 100%);
          max-height: 92vh;
          overflow-y: auto;
          background: var(--bg, #111);
          border: 1px solid var(--border, #333);
          box-shadow: 0 30px 100px rgba(0, 0, 0, 0.45);
        }

        /* LOGIN */

        .admin-login-box {
          position: relative;
          width: min(460px, 100%);
          margin: 0 auto;
          padding: 42px 36px;
        }

        .admin-close {
          position: absolute;
          top: 18px;
          right: 20px;
          border: 0;
          background: transparent;
          color: var(--text, #fff);
          font-size: 30px;
          cursor: pointer;
          line-height: 1;
        }

        .admin-eyebrow {
          font-family: var(--mono, monospace);
          font-size: 11px;
          letter-spacing: 0.12em;
          color: var(--accent-text, currentColor);
          margin-bottom: 12px;
        }

        .admin-login-box h2,
        .admin-dashboard h2 {
          margin: 0;
          font-family: var(--display, sans-serif);
          font-weight: 400;
        }

        .admin-login-box h2 {
          font-size: 38px;
        }

        .admin-description {
          margin: 12px 0 28px;
          color: var(--text-muted, #888);
          line-height: 1.6;
        }

        .admin-login-box label {
          display: block;
          margin-bottom: 8px;
          font-family: var(--mono, monospace);
          font-size: 11px;
          text-transform: uppercase;
        }

        .admin-login-box input {
          width: 100%;
          box-sizing: border-box;
          padding: 14px 15px;
          border: 1px solid var(--border, #333);
          background: transparent;
          color: var(--text, #fff);
          outline: none;
          font-family: var(--mono, monospace);
          font-size: 13px;
        }

        .admin-login-box input:focus {
          border-color: var(--accent-text, currentColor);
        }

        .admin-error {
          margin-top: 10px;
          font-family: var(--mono, monospace);
          font-size: 11px;
          color: #d9534f;
        }

        .admin-login-button {
          width: 100%;
          margin-top: 20px;
          padding: 14px;
          border: 0;
          background: var(--accent, #fff);
          color: var(--accent-ink, #000);
          font-family: var(--mono, monospace);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        /* DASHBOARD */

        .admin-dashboard {
          padding: 34px;
        }

        .admin-dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          position: relative;
        }

        .admin-dashboard h2 {
          font-size: 40px;
        }

        .admin-header-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .admin-logout {
          border: 1px solid var(--border, #333);
          background: transparent;
          color: var(--text, #fff);
          padding: 9px 14px;
          font-family: var(--mono, monospace);
          font-size: 10px;
          cursor: pointer;
        }

        .admin-tabs {
          display: flex;
          gap: 0;
          margin-top: 35px;
          border-bottom: 1px solid var(--border, #333);
        }

        .admin-tab {
          padding: 15px 24px;
          border: 0;
          border-bottom: 2px solid transparent;
          background: transparent;
          color: var(--text-muted, #888);
          font-family: var(--mono, monospace);
          font-size: 11px;
          cursor: pointer;
        }

        .admin-tab.active {
          color: var(--text, #fff);
          border-bottom-color: var(--accent-text, currentColor);
        }

        .admin-content {
          padding-top: 30px;
        }

        .admin-section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 24px;
        }

        .admin-section-heading h3 {
          margin: 0;
          font-family: var(--display, sans-serif);
          font-size: 28px;
          font-weight: 400;
        }

        .admin-count {
          font-family: var(--mono, monospace);
          font-size: 10px;
          color: var(--text-muted, #888);
        }

        .admin-testimonial-list {
          display: flex;
          flex-direction: column;
          gap: 1px;
          background: var(--border, #333);
          border: 1px solid var(--border, #333);
        }

        .admin-testimonial {
          background: var(--bg-alt, #171717);
          padding: 22px;
          display: flex;
          justify-content: space-between;
          gap: 25px;
        }

        .admin-testimonial-info {
          flex: 1;
        }

        .admin-testimonial-top {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .admin-testimonial-top strong {
          font-family: var(--display, sans-serif);
          font-size: 16px;
          font-weight: 400;
          text-transform: uppercase;
        }

        .featured-badge {
          font-family: var(--mono, monospace);
          font-size: 9px;
          padding: 4px 7px;
          border: 1px solid var(--accent-text, currentColor);
          color: var(--accent-text, currentColor);
        }

        .admin-designation {
          margin-top: 4px;
          color: var(--text-muted, #888);
          font-family: var(--mono, monospace);
          font-size: 10px;
        }

        .admin-testimonial-info p {
          margin: 13px 0 0;
          color: var(--text-muted, #aaa);
          font-size: 13px;
          line-height: 1.6;
        }

        .admin-testimonial-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .admin-testimonial-actions button {
          padding: 9px 12px;
          border: 1px solid var(--border, #444);
          background: transparent;
          color: var(--text, #fff);
          font-family: var(--mono, monospace);
          font-size: 9px;
          cursor: pointer;
        }

        .admin-testimonial-actions .delete-action {
          color: #d9534f;
        }

        .admin-loading,
        .admin-empty {
          padding: 50px 20px;
          border: 1px dashed var(--border, #333);
          text-align: center;
          color: var(--text-muted, #888);
          font-family: var(--mono, monospace);
          font-size: 11px;
        }

        @media (max-width: 700px) {

          .admin-dashboard {
            padding: 24px 18px;
          }

          .admin-dashboard h2 {
            font-size: 30px;
          }

          .admin-testimonial {
            flex-direction: column;
          }

          .admin-testimonial-actions {
            width: 100%;
          }

          .admin-testimonial-actions button {
            flex: 1;
          }

        }

      `}</style>
    </div>
  );
}
