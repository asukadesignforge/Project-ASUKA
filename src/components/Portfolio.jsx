import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import Reveal from "./Reveal.jsx";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

/* ==================================================
   CASE STUDY DATA
   (add a new key here + a PROJECTS entry to add
   another full case-study page in the future)
================================================== */

const CASE_STUDIES = {
  myrecipe: {
    id: "myrecipe",
    title: "MyRecipe",
    eyebrow: "UI / UX — PRODUCT DESIGN",
    intro:
      "A recipe discovery and meal-planning experience designed to make everyday cooking simpler, more organised, and more enjoyable. MyRecipe brings discovery, ingredients, categories, and planning into one focused product experience.",
    meta: { project: "MyRecipe", discipline: "UI / UX Design", year: "2026" },
    prototypeUrl:
      "https://www.figma.com/proto/jVSN5VoyMVROFXRMwfqtkm/MyRecipe?node-id=0-1&t=yLJrsEwFUMpt2yyP-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2094%3A2",

    problemTitle: (
      <>
        Cooking shouldn't
        <br />
        feel complicated.
      </>
    ),
    problemText:
      "Choosing what to cook can become surprisingly difficult. People may have ingredients at home but still struggle to decide what to prepare, find recipes across different places, or organise meals for the week. MyRecipe was created around the idea of bringing these everyday decisions into one simple experience.",
    problems: [
      {
        title: "Too many choices",
        text: "When there are countless recipes available, deciding what to cook can become more difficult than the cooking itself.",
      },
      {
        title: "Unused ingredients",
        text: "Ingredients already available in the kitchen can easily be overlooked when searching for something to prepare.",
      },
      {
        title: "Scattered planning",
        text: "Recipe discovery, ingredient checking, and meal planning are often treated as separate activities.",
      },
      {
        title: "Decision fatigue",
        text: "A useful cooking product should reduce unnecessary decisions and help users move from idea to meal quickly.",
      },
    ],

    solutionTitle: (
      <>
        One place to
        <br />
        <span>plan better.</span>
      </>
    ),
    solutionText:
      "MyRecipe combines recipe discovery and meal planning into a single product experience. Instead of making users jump between different actions, the interface is structured around the natural journey of discovering a recipe, checking ingredients, and planning what to cook.",
    solutions: [
      {
        title: "Recipe Discovery",
        text: "A visually clear discovery experience makes it easier to browse recipes and find something worth cooking.",
      },
      {
        title: "What's in your fridge?",
        text: "Users can start with ingredients they already have instead of beginning with a completely blank search.",
      },
      {
        title: "Categories",
        text: "Recipes are organised into meaningful categories so users can explore based on their current needs.",
      },
      {
        title: "Meal Planning",
        text: "A dedicated planning experience helps users organise recipes around upcoming meals.",
      },
    ],

    journeyTitle: (
      <>
        From discovery
        <br />
        to dinner.
      </>
    ),
    journeyText:
      "The experience is structured around a simple journey. Users can discover something interesting, understand the recipe, decide whether it fits their needs, and move towards planning the meal.",
    journey: [
      { title: "Discover", text: "Explore recipes through the home experience." },
      { title: "Explore", text: "Browse categories and relevant recipe collections." },
      { title: "Select", text: "Open a recipe and understand what is required." },
      { title: "Plan", text: "Organise recipes around upcoming meals." },
      { title: "Cook", text: "Move from planning to preparing the selected meal." },
    ],

    processTitle: (
      <>
        From problem
        <br />
        to experience.
      </>
    ),
    process: [
      {
        title: "Understand",
        text: "Identify the everyday friction involved in discovering, selecting, and planning meals.",
      },
      {
        title: "Structure",
        text: "Organise the product around clear navigation, discovery, categories, and planning flows.",
      },
      {
        title: "Design",
        text: "Create a visual system that balances food discovery with accessible information and clear hierarchy.",
      },
      {
        title: "Prototype",
        text: "Connect the screens into an interactive experience and explore how naturally users move through it.",
      },
    ],

    principlesTitle: (
      <>
        Designed around
        <br />
        the experience.
      </>
    ),
    principlesText:
      "MyRecipe was approached as a product experience rather than simply a collection of attractive screens. The goal was to make the interface easy to understand while keeping recipe discovery visually engaging.",
    principles: [
      { title: "Clear hierarchy", text: "Important information and actions receive stronger visual priority." },
      { title: "Reduced friction", text: "Common cooking decisions are simplified through focused navigation and flows." },
      { title: "Visual discovery", text: "Food imagery and structured categories support faster and more engaging browsing." },
      { title: "Consistent system", text: "Reusable components, spacing, typography, and interaction patterns create consistency." },
    ],

    thinkingTitle: (
      <>
        More than
        <br />a recipe app.
      </>
    ),
    thinkingText:
      "The intention behind MyRecipe is not simply to help users find recipes. It is to create a connected cooking journey where discovery, ingredients, categories, and planning support one another. Each part of the interface contributes to reducing the effort required to decide what to cook.",

    prototypeHeading: (
      <>
        See the
        <br />
        <span>experience.</span>
      </>
    ),
    prototypeText:
      "Explore the MyRecipe interface and experience the proposed user flow through the interactive Figma prototype.",
  },

  dormmate: {
    id: "dormmate",
    title: "DormMate",
    eyebrow: "UI / UX — PRODUCT DESIGN",
    intro:
      "A hostel management platform designed to simplify room allocation, fee tracking, complaints, and communication between wardens and residents — bringing the entire hostel experience into one connected system.",
    meta: { project: "DormMate", discipline: "UI / UX Design", year: "2026" },
    prototypeUrl:
      "https://www.figma.com/proto/FrOvjQcyA3Ezc3RSst5fPT/DormMate?t=qN1mWlTy6kWJilq2-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2367%3A991&show-proto-sidebar=1",

    problemTitle: (
      <>
        Managing a hostel
        <br />
        shouldn't feel chaotic.
      </>
    ),
    problemText:
      "Running a hostel today often means juggling registers, spreadsheets, and messages between wardens and residents. Room allocation, rent collection, and maintenance requests are usually managed on paper or across disconnected tools, causing delays, confusion, and lost information.",
    problems: [
      {
        title: "Manual room allocation",
        text: "Assigning rooms and beds by hand makes it hard to track vacancies and avoid double-booking.",
      },
      {
        title: "Scattered fee tracking",
        text: "Rent and fee payments are recorded across registers or spreadsheets, making dues hard to track.",
      },
      {
        title: "Slow complaint handling",
        text: "Maintenance and complaint requests get lost between residents and staff with no clear follow-up.",
      },
      {
        title: "Poor communication",
        text: "Notices and announcements rarely reach every resident at the right time.",
      },
    ],

    solutionTitle: (
      <>
        Simplify hostel
        <br />
        <span>operations.</span>
      </>
    ),
    solutionText:
      "DormMate brings room management, fee tracking, complaints, and communication into a single connected platform for wardens and residents alike. Instead of switching between registers and messages, every task lives inside one focused experience.",
    solutions: [
      {
        title: "Room & Bed Management",
        text: "A clear visual layout of rooms and beds makes allocation and vacancy tracking effortless.",
      },
      {
        title: "Fee & Payment Tracking",
        text: "Residents and wardens can track dues, payments, and receipts in real time.",
      },
      {
        title: "Complaint & Maintenance",
        text: "Residents raise issues directly in-app, and wardens track them through to resolution.",
      },
      {
        title: "Announcements",
        text: "Notices reach every resident instantly, keeping the hostel informed and connected.",
      },
    ],

    journeyTitle: (
      <>
        From check-in
        <br />
        to check-out.
      </>
    ),
    journeyText:
      "The experience is structured around the natural hostel lifecycle — from a resident registering, to a warden allocating a room, tracking payments, and resolving requests.",
    journey: [
      { title: "Register", text: "Residents onboard with their details and hostel information." },
      { title: "Allocate", text: "Wardens assign rooms and beds based on availability." },
      { title: "Pay", text: "Residents track and pay hostel fees directly in-app." },
      { title: "Report", text: "Issues and maintenance requests are logged instantly." },
      { title: "Resolve", text: "Wardens manage and close requests through a clear workflow." },
    ],

    processTitle: (
      <>
        From problem
        <br />
        to experience.
      </>
    ),
    process: [
      {
        title: "Understand",
        text: "Identify the everyday friction wardens and residents face in managing a hostel.",
      },
      {
        title: "Structure",
        text: "Organise the product around clear allocation, payment, and communication flows.",
      },
      {
        title: "Design",
        text: "Create a visual system that keeps information clear for both residents and staff.",
      },
      {
        title: "Prototype",
        text: "Connect the screens into an interactive experience and test how naturally users move through it.",
      },
    ],

    principlesTitle: (
      <>
        Designed around
        <br />
        every role.
      </>
    ),
    principlesText:
      "DormMate was approached as a product experience for two audiences at once. The goal was to keep the interface simple for residents while giving wardens the clarity they need to run the hostel.",
    principles: [
      { title: "Clear hierarchy", text: "Important information and actions receive stronger visual priority." },
      { title: "Reduced friction", text: "Common hostel tasks are simplified through focused navigation and flows." },
      { title: "Role clarity", text: "Interfaces adapt to distinguish resident and warden actions clearly." },
      { title: "Consistent system", text: "Reusable components, spacing, typography, and interaction patterns create consistency." },
    ],

    thinkingTitle: (
      <>
        More than
        <br />a booking app.
      </>
    ),
    thinkingText:
      "The intention behind DormMate is not simply to digitise room bookings. It is to create a connected hostel experience where allocation, payments, complaints, and communication support one another, reducing the effort required to run a hostel smoothly.",

    prototypeHeading: (
      <>
        See the
        <br />
        <span>experience.</span>
      </>
    ),
    prototypeText:
      "Explore the DormMate interface and experience the proposed hostel management flow through the interactive Figma prototype.",
  },
};

// Image links can be full URLs (Cloudinary etc.) or legacy relative API paths
const resolveImage = (url) => {
  if (!url) return null;
  return /^https?:\/\//i.test(url) ? url : `${API_BASE_URL}${url}`;
};

const formatTitle = (title) => {
  if (!title) return null;

  // Split only when there's a second capital word
  const parts = title.split(/(?=[A-Z][a-z])/);

  // If only one word → return as is (Ledgerly, Havenly etc.)
  if (parts.length === 1) return title;

  return (
    <>
      {parts[0]}
      <span>{parts.slice(1).join("")}</span>
    </>
  );
};

/* ==================================================
   POSTER PROJECTS
   (lightweight — no full case study, just a
   full-screen lightbox view. Add a new object here
   with cat:"posters" + posterView:true to add more.)
================================================== */


const FILTERS = [
  ["all", "All"],
  ["uiux", "UI/UX"],
  ["posters", "Posters"],
  ["product", "Product Design"],
  ["system", "Design Systems"],
];

/* ==================================================
   POSTER LIGHTBOX
   (full-screen viewer for poster-only projects —
   image-first, no case-study structure)
================================================== */

function PosterLightbox({ posters, activeIndex, onClose, onNavigate }) {
  const poster = posters[activeIndex];

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(1);
      if (e.key === "ArrowLeft") onNavigate(-1);
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onNavigate]);

  if (!poster) return null;

  return (
    <div className="poster-overlay">
      <style>{`

        .poster-overlay{
          position:fixed;
          inset:0;
          z-index:99999;

          width:100vw;
          height:100vh;

          background:rgba(8,8,8,.97);

          display:flex;
          flex-direction:column;

          animation:poster-fade .35s ease both;
        }

        @keyframes poster-fade{
          from{ opacity:0; }
          to{ opacity:1; }
        }

        .poster-topbar{
          display:flex;
          justify-content:space-between;
          align-items:center;

          padding:22px 5vw;
        }

        .poster-close{
          display:inline-flex;
          align-items:center;
          gap:8px;

          border:0;
          background:transparent;

          font-family:var(--mono);
          font-size:11px;
          letter-spacing:.08em;
          text-transform:uppercase;

          color:rgba(255,255,255,.7);

          cursor:pointer;

          transition:color .25s ease;
        }

        .poster-close:hover{
          color:#fff;
        }

        .poster-counter{
          font-family:var(--mono);
          font-size:11px;
          letter-spacing:.08em;

          color:rgba(255,255,255,.5);
        }

        .poster-stage{
          flex:1;

          display:flex;
          align-items:center;
          justify-content:center;

          padding:10px 6vw 20px;

          min-height:0;
          position:relative;
        }

        .poster-image{
          max-width:100%;
          max-height:100%;

          object-fit:contain;

          box-shadow:0 30px 80px rgba(0,0,0,.55);

          animation:poster-pop .4s cubic-bezier(.16,.8,.3,1) both;
        }

        @keyframes poster-pop{
          from{
            opacity:0;
            transform:scale(.97) translateY(10px);
          }
          to{
            opacity:1;
            transform:scale(1) translateY(0);
          }
        }

        .poster-nav{
          position:absolute;

          top:50%;
          transform:translateY(-50%);

          width:46px;
          height:46px;

          display:flex;
          align-items:center;
          justify-content:center;

          border:1px solid rgba(255,255,255,.25);
          border-radius:999px;

          background:rgba(255,255,255,.04);
          color:#fff;

          cursor:pointer;

          transition:
            background .25s ease,
            border-color .25s ease,
            transform .25s ease;
        }

        .poster-nav:hover{
          background:rgba(255,255,255,.12);
          border-color:rgba(255,255,255,.5);
        }

        .poster-nav.prev{ left:3vw; }
        .poster-nav.next{ right:3vw; }

        .poster-info{
          text-align:center;

          padding:0 20px 40px;
        }

        .poster-info .poster-tag{
          font-family:var(--mono);
          font-size:10px;
          letter-spacing:.1em;
          text-transform:uppercase;

          color:var(--accent-text,#e7b96b);

          margin-bottom:8px;
        }

        .poster-info h2{
          margin:0 0 6px;

          font-family:var(--display);
          font-weight:400;
          font-size:clamp(24px,4vw,38px);
          letter-spacing:-.02em;
          text-transform:uppercase;

          color:#fff;
        }

        .poster-info p{
          margin:0;

          font-family:var(--mono);
          font-size:11.5px;

          color:rgba(255,255,255,.5);
        }

        @media(max-width:640px){

          .poster-topbar{
            padding:18px 20px;
          }

          .poster-nav{
            width:38px;
            height:38px;
          }

          .poster-nav.prev{ left:2vw; }
          .poster-nav.next{ right:2vw; }

          .poster-info{
            padding:0 16px 28px;
          }

        }

      `}</style>

      <div className="poster-topbar">
        <button className="poster-close" onClick={onClose}>
          <X size={15} />
          Close
        </button>

        <div className="poster-counter">
          {String(activeIndex + 1).padStart(2, "0")} / {String(posters.length).padStart(2, "0")}
        </div>
      </div>

      <div
        className="poster-stage"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <button
          className="poster-nav prev"
          onClick={() => onNavigate(-1)}
          aria-label="Previous poster"
        >
          <ArrowLeft size={18} />
        </button>

        <img
          src={poster.posterImage || poster.image}
          alt={poster.title}
          className="poster-image"
        />

        <button
          className="poster-nav next"
          onClick={() => onNavigate(1)}
          aria-label="Next poster"
        >
          <ArrowRight size={18} />
        </button>
      </div>

      <div className="poster-info">
        <div className="poster-tag">{poster.tag}</div>
        <h2>{formatTitle(poster.title)}</h2>
        <p>{poster.meta}</p>
      </div>
    </div>
  );
}

/* ==================================================
   CASE STUDY PAGE (shared by MyRecipe & DormMate)
================================================== */

function CaseStudyPage({ data, onBack }) {
  return (
    <div className="myrecipe-overlay">

      <style>{`

        /* ==================================================
           FULL SCREEN CASE STUDY
        ================================================== */

        .myrecipe-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;

          width: 100vw;
          height: 100vh;

          overflow-y: auto;
          overflow-x: hidden;

          background: var(--bg);
          color: var(--text);

          overscroll-behavior: contain;
        }

        /* ==================================================
           TOP BAR
        ================================================== */

        .case-topbar {
          position: sticky;
          top: 0;
          z-index: 100;

          width: 100%;

          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;

          padding: 20px 5vw;

          background: color-mix(
            in srgb,
            var(--bg) 94%,
            transparent
          );

          backdrop-filter: blur(16px);

          border-bottom: 1px solid var(--border);
        }

        .case-back {
          justify-self: start;

          display: inline-flex;
          align-items: center;
          gap: 8px;

          border: 0;
          padding: 0;

          background: transparent;

          font-family: var(--mono);
          font-size: 11px;
          font-weight: 400;
          letter-spacing: .08em;
          text-transform: uppercase;

          color: var(--text-muted);

          cursor: pointer;

          transition: color .25s ease;
        }

        .case-back:hover {
          color: var(--text);
        }

        .case-brand {
          justify-self: center;

          font-family: var(--display);

          font-size: 18px;
          font-weight: 700;

          letter-spacing: .025em;

          text-transform: uppercase;

          white-space: nowrap;
        }

        .case-page-label {
          justify-self: end;

          font-family: var(--mono);

          font-size: 9px;
          letter-spacing: .1em;

          color: var(--accent-text);

          text-transform: uppercase;
        }

        /* ==================================================
           MAIN CONTAINER
        ================================================== */

        .case-container {
          width: min(1100px, 90vw);

          margin: 0 auto;
        }

        /* ==================================================
           HERO
        ================================================== */

        .case-hero {
          padding-top: 115px;
        }

        .case-eyebrow {
          font-family: var(--mono);

          font-size: 10px;

          letter-spacing: .12em;

          text-transform: uppercase;

          color: var(--accent-text);

          margin-bottom: 20px;
        }

        .case-title {
          margin: 0;

          font-family: var(--display);

          font-weight: 400;

          font-size: clamp(
            64px,
            12vw,
            150px
          );

          line-height: .82;

          letter-spacing: -.035em;

          text-transform: uppercase;
        }

        .case-title span {
          background: var(--accent);

          color: var(--accent-ink);

          padding: 0 12px;
        }

        .case-intro {
          max-width: 720px;

          margin-top: 45px;

          font-size: 18px;

          line-height: 1.75;

          color: var(--text-muted);
        }

        /* ==================================================
           META
        ================================================== */

        .case-meta {
          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          margin-top: 70px;

          border-top:
            1px solid var(--border);

          border-bottom:
            1px solid var(--border);
        }

        .meta-item {
          padding: 25px 20px 25px 0;
        }

        .meta-item + .meta-item {
          border-left:
            1px solid var(--border);

          padding-left: 20px;
        }

        .meta-label {
          font-family: var(--mono);

          font-size: 9px;

          letter-spacing: .08em;

          text-transform: uppercase;

          color: var(--text-muted);

          margin-bottom: 8px;
        }

        .meta-value {
          font-size: 14px;
        }

        /* ==================================================
           SECTIONS
        ================================================== */

        .case-section {
          padding-top: 165px;
        }

        .section-label {
          font-family: var(--mono);

          font-size: 10px;

          letter-spacing: .1em;

          text-transform: uppercase;

          color: var(--accent-text);

          margin-bottom: 18px;
        }

        .section-title {
          margin: 0 0 30px;

          font-family: var(--display);

          font-size: clamp(
            42px,
            6vw,
            72px
          );

          line-height: .9;

          font-weight: 400;

          text-transform: uppercase;

          letter-spacing: -.025em;
        }

        .section-title span {
          background: var(--accent);

          color: var(--accent-ink);

          padding: 0 7px;
        }

        .section-text {
          max-width: 760px;

          color: var(--text-muted);

          font-size: 16px;

          line-height: 1.8;
        }

        /* ==================================================
           PROBLEM
        ================================================== */

        .problem-grid {
          display: grid;

          grid-template-columns:
            repeat(2, 1fr);

          gap: 1px;

          margin-top: 55px;

          background: var(--border);

          border:
            1px solid var(--border);
        }

        .problem-card {
          background: var(--bg);

          padding: 32px;

          min-height: 210px;

          transition:
            background .3s ease,
            transform .3s ease;
        }

        .problem-card:hover {
          background: var(--surface);

          transform:
            translateY(-3px);
        }

        .problem-number {
          font-family: var(--mono);

          font-size: 10px;

          color: var(--accent-text);

          margin-bottom: 45px;
        }

        .problem-card h3 {
          margin: 0 0 12px;

          font-family: var(--display);

          font-size: 22px;

          font-weight: 400;

          text-transform: uppercase;
        }

        .problem-card p {
          margin: 0;

          font-size: 13px;

          line-height: 1.7;

          color: var(--text-muted);
        }

        /* ==================================================
           SOLUTION
        ================================================== */

        .solution-box {
          margin-top: 50px;

          border:
            1px solid var(--border);

          padding: clamp(
            30px,
            6vw,
            70px
          );

          background: var(--surface);
        }

        .solution-list {
          display: grid;

          grid-template-columns:
            repeat(2, 1fr);

          gap: 45px;

          margin-top: 60px;
        }

        .solution-item {
          border-top:
            1px solid var(--border);

          padding-top: 20px;
        }

        .solution-index {
          font-family: var(--mono);

          font-size: 10px;

          color: var(--accent-text);

          margin-bottom: 20px;
        }

        .solution-item strong {
          display: block;

          font-family: var(--display);

          font-size: 21px;

          font-weight: 400;

          text-transform: uppercase;

          margin-bottom: 10px;
        }

        .solution-item p {
          margin: 0;

          font-size: 13px;

          line-height: 1.7;

          color: var(--text-muted);
        }

        /* ==================================================
           USER JOURNEY
        ================================================== */

        .journey {
          display: grid;

          grid-template-columns:
            repeat(5, 1fr);

          gap: 1px;

          background: var(--border);

          border:
            1px solid var(--border);

          margin-top: 50px;
        }

        .journey-item {
          background: var(--bg);

          padding: 25px 20px;

          min-height: 190px;
        }

        .journey-number {
          font-family: var(--mono);

          font-size: 10px;

          color: var(--accent-text);

          margin-bottom: 40px;
        }

        .journey-item h3 {
          font-family: var(--display);

          font-size: 18px;

          font-weight: 400;

          text-transform: uppercase;

          margin: 0 0 10px;
        }

        .journey-item p {
          font-size: 12px;

          line-height: 1.6;

          color: var(--text-muted);

          margin: 0;
        }

        /* ==================================================
           UX PROCESS
        ================================================== */

        .process {
          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 1px;

          background: var(--border);

          border:
            1px solid var(--border);

          margin-top: 50px;
        }

        .process-item {
          background: var(--bg);

          padding: 30px 24px;

          min-height: 250px;
        }

        .process-number {
          font-family: var(--mono);

          font-size: 10px;

          color: var(--accent-text);

          margin-bottom: 55px;
        }

        .process-item h3 {
          margin: 0 0 12px;

          font-family: var(--display);

          font-size: 21px;

          font-weight: 400;

          text-transform: uppercase;
        }

        .process-item p {
          margin: 0;

          font-size: 13px;

          line-height: 1.7;

          color: var(--text-muted);
        }

        /* ==================================================
           DESIGN PRINCIPLES
        ================================================== */

        .principles {
          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 25px;

          margin-top: 55px;
        }

        .principle {
          border-top:
            1px solid var(--border);

          padding-top: 20px;
        }

        .principle-number {
          font-family: var(--mono);

          font-size: 10px;

          color: var(--accent-text);

          margin-bottom: 30px;
        }

        .principle h3 {
          margin: 0 0 10px;

          font-family: var(--display);

          font-size: 19px;

          font-weight: 400;

          text-transform: uppercase;
        }

        .principle p {
          margin: 0;

          color: var(--text-muted);

          font-size: 13px;

          line-height: 1.65;
        }

        /* ==================================================
           PRODUCT THINKING
        ================================================== */

        .thinking {
          display: grid;

          grid-template-columns:
            1fr 1fr;

          gap: 70px;

          padding: 70px 0;

          border-top:
            1px solid var(--border);

          border-bottom:
            1px solid var(--border);
        }

        .thinking h2 {
          margin: 0;

          font-family: var(--display);

          font-size: clamp(
            40px,
            5vw,
            70px
          );

          line-height: .9;

          font-weight: 400;

          text-transform: uppercase;
        }

        .thinking p {
          margin: 0;

          font-size: 16px;

          line-height: 1.8;

          color: var(--text-muted);
        }

        /* ==================================================
           PROTOTYPE
        ================================================== */

        .prototype-section {
          text-align: center;

          padding: 130px 20px;

          border-top:
            1px solid var(--border);

          border-bottom:
            1px solid var(--border);
        }

        .prototype-section h2 {
          margin: 0 0 25px;

          font-family: var(--display);

          font-size: clamp(
            50px,
            8vw,
            100px
          );

          line-height: .85;

          font-weight: 400;

          text-transform: uppercase;
        }

        .prototype-section h2 span {
          background: var(--accent);

          color: var(--accent-ink);

          padding: 0 8px;
        }

        .prototype-section p {
          max-width: 550px;

          margin: 0 auto 40px;

          font-size: 15px;

          line-height: 1.75;

          color: var(--text-muted);
        }

        .prototype-btn {
          display: inline-flex;

          align-items: center;

          gap: 10px;

          border:
            1.5px solid var(--text);

          border-radius: 999px;

          padding: 15px 30px;

          font-family: var(--display);

          font-size: 13px;

          text-transform: uppercase;

          transition:
            background .25s ease,
            color .25s ease,
            transform .25s ease;
        }

        .prototype-btn:hover {
          background: var(--text);

          color: var(--bg);

          transform:
            translateY(-2px);
        }

        /* ==================================================
           BOTTOM NAVIGATION
        ================================================== */

        .case-bottom {
          display: flex;

          justify-content:
            space-between;

          align-items: center;

          padding: 90px 0 50px;
        }

        .bottom-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;

          border: 0;
          padding: 0;

          background: transparent;

          font-family: var(--mono);
          font-size: 11px;
          font-weight: 400;
          letter-spacing: .08em;
          text-transform: uppercase;

          color: var(--text-muted);

          cursor: pointer;

          transition: color .25s ease;
        }

        .bottom-back:hover {
          color: var(--text);
        }

        .bottom-label {
          font-family: var(--mono);

          font-size: 9px;

          letter-spacing: .08em;

          text-transform: uppercase;

          color: var(--text-muted);
        }

        /* ==================================================
           RESPONSIVE
        ================================================== */

        @media(max-width:1000px) {

          .journey {
            grid-template-columns:
              repeat(3, 1fr);
          }

          .principles {
            grid-template-columns:
              repeat(2, 1fr);
          }

        }

        @media(max-width:800px) {

          .case-topbar {
            grid-template-columns:
              1fr auto;
          }

          .case-brand {
            justify-self: end;
            grid-column: 2;
            grid-row: 1;
          }

          .case-back {
            grid-column: 1;
            grid-row: 1;
          }

          .case-page-label {
            display: none;
          }

          
          .empty-state {
            width: 100%;
            padding: 80px 20px;
            text-align: center;
            border: 1px solid var(--border);
            background: var(--surface);
          }

          .empty-state h3 {
            font-family: var(--display);
            font-size: 22px;
            text-transform: uppercase;
            margin-bottom: 10px;
          }

          .empty-state p {
            font-family: var(--mono);
            font-size: 12px;
            color: var(--text-muted);
          }


          .case-hero {
            padding-top: 80px;
          }

          .case-meta {
            grid-template-columns: 1fr;
          }

          .meta-item + .meta-item {
            border-left: 0;

            border-top:
              1px solid var(--border);

            padding-left: 0;
          }

          .problem-grid,
          .solution-list,
          .thinking {
            grid-template-columns: 1fr;
          }

          .journey {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .process {
            grid-template-columns:
              repeat(2, 1fr);
          }

        }

        @media(max-width:500px) {

          .case-topbar {
            padding: 17px 20px;
          }

          .case-brand {
            font-size: 14px;
          }

          .case-container {
            width: calc(100% - 40px);
          }

          .case-title {
            font-size:
              clamp(
                54px,
                18vw,
                90px
              );
          }

          .journey,
          .process,
          .principles {
            grid-template-columns: 1fr;
          }

          .case-section {
            padding-top: 110px;
          }

          .case-bottom {
            flex-direction: column;

            align-items: flex-start;

            gap: 25px;
          }

          .bottom-back {
            font-size: 11px;
          }

        }

      `}</style>

      {/* ==================================================
          TOP NAVIGATION
      ================================================== */}

      <header className="case-topbar">

        <button
          className="case-back"
          onClick={onBack}
        >
          <ArrowLeft size={15} />

          Back to Work
        </button>

        <div className="case-brand">
          ASUKA DESIGNFORGE
        </div>

        <div className="case-page-label">
          {data.title.toUpperCase()} / CASE STUDY
        </div>

      </header>

      {/* ==================================================
          CONTENT
      ================================================== */}

      <div className="case-container">

        {/* HERO */}

        <Reveal className="case-hero">

          <div className="case-eyebrow">
            {data.eyebrow}
          </div>

          <h1 className="case-title">
            {formatTitle(data.title)}
          </h1>

          <p className="case-intro">
            {data.intro}
          </p>

          <div className="case-meta">

            <div className="meta-item">
              <div className="meta-label">
                Project
              </div>

              <div className="meta-value">
                {data.meta.project}
              </div>
            </div>

            <div className="meta-item">
              <div className="meta-label">
                Discipline
              </div>

              <div className="meta-value">
                {data.meta.discipline}
              </div>
            </div>

            <div className="meta-item">
              <div className="meta-label">
                Year
              </div>

              <div className="meta-value">
                {data.meta.year}
              </div>
            </div>

          </div>

        </Reveal>

        {/* ==================================================
            01 — PROBLEM
        ================================================== */}

        <Reveal className="case-section">

          <div className="section-label">
            01 — THE PROBLEM
          </div>

          <h2 className="section-title">
            {data.problemTitle}
          </h2>

          <p className="section-text">
            {data.problemText}
          </p>

          <div className="problem-grid">

            {data.problems.map((item, i) => (

              <div className="problem-card" key={item.title}>

                <div className="problem-number">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </Reveal>

        {/* ==================================================
            02 — SOLUTION
        ================================================== */}

        <Reveal className="case-section">

          <div className="section-label">
            02 — PROPOSED SOLUTION
          </div>

          <div className="solution-box">

            <h2 className="section-title">
              {data.solutionTitle}
            </h2>

            <p className="section-text">
              {data.solutionText}
            </p>

            <div className="solution-list">

              {data.solutions.map((item, i) => (

                <div className="solution-item" key={item.title}>

                  <div className="solution-index">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <strong>
                    {item.title}
                  </strong>

                  <p>
                    {item.text}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </Reveal>

        {/* ==================================================
            03 — USER JOURNEY
        ================================================== */}

        <Reveal className="case-section">

          <div className="section-label">
            03 — USER JOURNEY
          </div>

          <h2 className="section-title">
            {data.journeyTitle}
          </h2>

          <p className="section-text">
            {data.journeyText}
          </p>

          <div className="journey">

            {data.journey.map((item, i) => (

              <div className="journey-item" key={item.title}>

                <div className="journey-number">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </Reveal>

        {/* ==================================================
            04 — UX PROCESS
        ================================================== */}

        <Reveal className="case-section">

          <div className="section-label">
            04 — UX PROCESS
          </div>

          <h2 className="section-title">
            {data.processTitle}
          </h2>

          <div className="process">

            {data.process.map((item, i) => (

              <div className="process-item" key={item.title}>

                <div className="process-number">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </Reveal>

        {/* ==================================================
            05 — DESIGN PRINCIPLES
        ================================================== */}

        <Reveal className="case-section">

          <div className="section-label">
            05 — DESIGN PRINCIPLES
          </div>

          <h2 className="section-title">
            {data.principlesTitle}
          </h2>

          <p className="section-text">
            {data.principlesText}
          </p>

          <div className="principles">

            {data.principles.map((item, i) => (

              <div className="principle" key={item.title}>

                <div className="principle-number">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </Reveal>

        {/* ==================================================
            06 — PRODUCT THINKING
        ================================================== */}

        <Reveal className="case-section">

          <div className="section-label">
            06 — PRODUCT THINKING
          </div>

          <div className="thinking">

            <h2>
              {data.thinkingTitle}
            </h2>

            <p>
              {data.thinkingText}
            </p>

          </div>

        </Reveal>

        {/* ==================================================
            07 — PROTOTYPE
        ================================================== */}

        <Reveal className="case-section">

          <div className="prototype-section">

            <div className="section-label">
              07 — INTERACTIVE PROTOTYPE
            </div>

            <h2>
              {data.prototypeHeading}
            </h2>

            <p>
              {data.prototypeText}
            </p>

            <a
              href={data.prototypeUrl}
              className="prototype-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Figma Prototype

              <ArrowUpRight size={16} />
            </a>

          </div>

        </Reveal>

        {/* ==================================================
            BOTTOM BACK
        ================================================== */}

        <div className="case-bottom">

          <button
            className="bottom-back"
            onClick={onBack}
          >
            <ArrowLeft size={15} />

            Back to Selected Work
          </button>

          <div className="bottom-label">
            {data.title} / UI / UX Case Study
          </div>

        </div>

      </div>
    </div>
  );
}

/* ==================================================
   PORTFOLIO
================================================== */

export default function Portfolio() {
  const [filter, setFilter] = useState("all");

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const initialHash = window.location.hash.replace("#", "");

  const [activeCase, setActiveCase] = useState(
    CASE_STUDIES[initialHash] ? initialHash : null
  );
  
    useEffect(() => {
    const fetchDesigns = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE_URL}/api/designs`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch designs");
        }

        const data = await response.json();

        const formattedProjects = data.map((design) => {
          const caseId =
            design.title?.toLowerCase() === "myrecipe"
              ? "myrecipe"
              : design.title?.toLowerCase() === "dormmate"
              ? "dormmate"
              : null;

          return {
    id: design.id,

    cat: design.category,

    tag:
        design.category === "uiux"
            ? "UI / UX"
            : design.category === "posters"
            ? "POSTER"
            : design.category === "product"
            ? "PRODUCT"
            : "DESIGN SYSTEM",

    title: design.title,

    meta:
        `${design.source === "figma" ? "Figma" : "Local"} design`,

    image: resolveImage(design.imageUrl),

    posterImage: resolveImage(design.posterUrl),

    figmaUrl:
        design.figmaUrl || "",

    caseStudy:
        Boolean(caseId),

    caseId:
        caseId,

    posterView:
        !caseId && design.category !== "uiux",

    figmaView:
        design.category === "uiux" &&
        Boolean(design.figmaUrl),
};
        });

        setProjects(formattedProjects);
      } catch (error) {
        console.error("Error fetching designs:", error);
        setError("Unable to load designs.");
      } finally {
        setLoading(false);
      }
    };

    fetchDesigns();

const handlePortfolioUpdated = () => {
  fetchDesigns();
};

window.addEventListener(
  "portfolioUpdated",
  handlePortfolioUpdated
);

return () => {
  window.removeEventListener(
    "portfolioUpdated",
    handlePortfolioUpdated
  );
};
}, []);

  // Posters shown in the lightbox — filtered once, reused for nav order
  const posterProjects = projects.filter(
  (p) => p.posterView
);

  const [posterIndex, setPosterIndex] = useState(null);

  const shown =
  filter === "all"
    ? projects
    : projects.filter((p) => p.cat === filter);

  /*
   * Open a case study by id ("myrecipe" | "dormmate")
   */
  const openCase = (id) => {
    setActiveCase(id);

    window.history.pushState(
      { case: id },
      "",
      `#${id}`
    );

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  };

  /*
   * Open the poster lightbox at a given poster id
   */
  const openPoster = (id) => {
    const index = posterProjects.findIndex((p) => p.id === id);

    if (index !== -1) {
      setPosterIndex(index);
    }
  };

  const closePoster = () => setPosterIndex(null);

  const navigatePoster = (dir) => {
    setPosterIndex((i) => {
      if (i === null) return i;

      const len = posterProjects.length;

      return (i + dir + len) % len;
    });
  };

  /*
   * Go back to landing page Work section
   */
  const backToWork = () => {
    setActiveCase(null);

    window.history.pushState(
      {},
      "",
      "#work"
    );

    setTimeout(() => {
      document.getElementById("work")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  /*
   * Browser back / forward support
   */
  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.replace("#", "");

      if (CASE_STUDIES[hash]) {
        setActiveCase(hash);

        window.scrollTo({
          top: 0,
          behavior: "instant",
        });
      } else {
        setActiveCase(null);
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener(
        "popstate",
        handlePopState
      );
    };
  }, []);

  /*
   * IMPORTANT:
   *
   * When a case study is open, lock the landing page
   * underneath it.
   */
  useEffect(() => {
    if (activeCase) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [activeCase]);

  /*
   ==================================================
   CASE STUDY VIEW
   ==================================================
   */

  if (activeCase && CASE_STUDIES[activeCase]) {
    return (
      <CaseStudyPage
        data={CASE_STUDIES[activeCase]}
        onBack={backToWork}
      />
    );
  }

  /*
   ==================================================
   NORMAL PORTFOLIO
   ==================================================
   */

  return (
    <section className="sec" id="work">

      <style>{`

        .filters{
          display:flex;
          gap:9px;
          flex-wrap:wrap;
          margin-bottom:38px;
        }

        .filter-btn{
          font-family:var(--mono);
          font-size:11px;
          letter-spacing:.07em;
          text-transform:uppercase;

          padding:9px 16px;

          border:1px solid var(--border);

          color:var(--text-muted);

          background:transparent;

          cursor:pointer;

          transition:
            all .3s cubic-bezier(.16,.8,.3,1);
        }

        .filter-btn.active,
        .filter-btn:hover{
          background:var(--text);

          color:var(--bg);

          border-color:var(--text);
        }

        .work-grid{
          display:grid;

          grid-template-columns:
            repeat(3,1fr);

          gap:20px;
        }

        @media(max-width:980px){

          .work-grid{
            grid-template-columns:
              repeat(2,1fr);
          }

        }

        @media(max-width:600px){

          .work-grid{
            grid-template-columns:1fr;
          }

        }

        .proj{
          position:relative;

          overflow:hidden;

          border:1px solid var(--border);

          display:flex;

          flex-direction:column;

          justify-content:flex-end;

          min-height:270px;

          padding:20px;

          color:#fff;

          cursor:pointer;

          animation:
            proj-in
            .5s
            cubic-bezier(.16,.8,.3,1)
            both;
        }

        @keyframes proj-in{

          from{
            opacity:0;

            transform:
              translateY(14px)
              scale(.98);
          }

          to{
            opacity:1;

            transform:
              translateY(0)
              scale(1);
          }

        }

        .proj-bg{
          position:absolute;

          inset:0;

          z-index:0;

          transition:
            transform
            .6s
            cubic-bezier(.2,.8,.2,1);
        }

        

        .proj:hover .proj-bg{
          transform:scale(1.08);
        }

        .proj-scrim{
          position:absolute;

          inset:0;

          background:
            linear-gradient(
              180deg,
              transparent 32%,
              rgba(0,0,0,.72) 100%
            );

          z-index:1;
        }

        .proj-body{
          position:relative;

          z-index:2;
        }

        .proj-tag{
          font-family:var(--mono);

          font-size:10.5px;

          letter-spacing:.09em;

          text-transform:uppercase;

          color:var(--accent);

          margin-bottom:7px;
        }

        .proj-title{
          font-family:var(--display);

          font-weight:400;

          font-size:21px;

          text-transform:uppercase;

          line-height:1;

          display:flex;

          align-items:center;

          gap:8px;
        }

        .proj-title svg{
          opacity:0;

          transform:
            translate(-4px,4px);

          transition:
            all .3s ease;
        }

        .proj:hover .proj-title svg{
          opacity:1;

          transform:
            translate(0,0);
        }

        .proj-meta{
          font-family:var(--mono);

          font-size:10.5px;

          color:
            rgba(255,255,255,.72);

          margin-top:7px;
        }

        .proj-case-label{
          position:absolute;

          top:18px;

          right:18px;

          z-index:3;

          font-family:var(--mono);

          font-size:9px;

          letter-spacing:.08em;

          text-transform:uppercase;

          padding:7px 10px;

          border:
            1px solid
            rgba(255,255,255,.4);

          background:
            rgba(0,0,0,.15);

          backdrop-filter:blur(6px);

          opacity:.8;

          transition:
            opacity .25s ease,
            background .25s ease;
        }

        .proj:hover .proj-case-label{
          opacity:1;

          background:
            rgba(0,0,0,.35);
        }

      `}</style>

      {/* PORTFOLIO HEADER */}

      <Reveal className="sec-head">

        <div className="eyebrow">

          <span className="n">
            02
          </span>

          {" — "}

          SELECTED WORK

        </div>

        <h2>
          Projects, shipped.
        </h2>

      </Reveal>

      {/* FILTERS */}

      <Reveal>

        <div className="filters">

          {FILTERS.map(
            ([key, label]) => (

              <button
                key={key}

                className={
                  `filter-btn ${filter === key
                    ? "active"
                    : ""
                  }`
                }

                onClick={() =>
                  setFilter(key)
                }
              >
                {label}
              </button>

            )
          )}

        </div>

      </Reveal>

      {/* PROJECTS */}

{loading ? (
  <div className="empty-state">
    <h3>Loading designs...</h3>
    <p>
      Fetching selected work from the portfolio database.
    </p>
  </div>
) : error ? (
  <div className="empty-state">
    <h3>Unable to load designs</h3>
    <p>{error}</p>
  </div>
) : shown.length === 0 ? (
  <div className="empty-state">
    <h3>
      No{" "}
      {FILTERS.find((f) => f[0] === filter)?.[1] ||
        "projects"}{" "}
      projects
    </h3>

    <p>
      Projects for this category haven’t been added yet.
      Check back later or explore other work.
    </p>
  </div>
) : (
  <div className="work-grid">
    {shown.map((p) => (
      <a
        key={p.id}
        className="proj"
        href={
          p.caseStudy
            ? `#${p.caseId}`
            : p.posterView
            ? "#"
            : "#contact"
        }
        onClick={(e) => {

    if (p.caseStudy) {

        e.preventDefault();

        openCase(p.caseId);

    }

    else if (p.figmaView) {

        e.preventDefault();

        window.open(
            p.figmaUrl,
            "_blank",
            "noopener,noreferrer"
        );

    }

    else if (p.posterView) {

        e.preventDefault();

        openPoster(p.id);

    }

}}
      >

        {p.caseStudy && (
          <div className="proj-case-label">
            View Case Study
          </div>
        )}

        {p.posterView && (
          <div className="proj-case-label">
            View Design
          </div>
        )}

        <div
    className="proj-bg"
    style={{
        backgroundImage: `url(${p.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
    }}
/>

        <div className="proj-scrim" />

        <div className="proj-body">
          <div className="proj-tag">
            {p.tag}
          </div>

          <div className="proj-title">
            {formatTitle(p.title)}
            <ArrowUpRight size={16} />
          </div>

          <div className="proj-meta">
            {p.meta}
          </div>
        </div>

      </a>
    ))}
  </div>
)}
      {/* POSTER LIGHTBOX */}

      {posterIndex !== null && (

        <PosterLightbox
          posters={posterProjects}
          activeIndex={posterIndex}
          onClose={closePoster}
          onNavigate={navigatePoster}
        />

      )}

    </section>
  );
}
