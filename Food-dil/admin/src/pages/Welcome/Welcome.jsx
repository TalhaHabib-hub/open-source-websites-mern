import { Link } from "react-router-dom";
import "./Welcome.css";

const actions = [
  {
    number: "01",
    icon: "+",
    title: "Add a dish",
    description: "Bring something delicious to your menu.",
    label: "Add item",
    to: "/add",
    className: "welcome-action--add",
  },
  {
    number: "02",
    icon: "≡",
    title: "Your menu",
    description: "Review and update the dishes you serve.",
    label: "View menu",
    to: "/list",
    className: "welcome-action--menu",
  },
  {
    number: "03",
    icon: "↗",
    title: "Order desk",
    description: "Check incoming orders and keep things moving.",
    label: "Manage orders",
    to: "/orders",
    className: "welcome-action--orders",
  },
];

const Welcome = () => {
  return (
    <main className="welcome-page">
      <section className="welcome-hero" aria-labelledby="welcome-title">
        <div className="welcome-hero__copy">
          <span className="welcome-eyebrow">
            <span className="welcome-eyebrow__dot" />
            YOUR KITCHEN, AT A GLANCE
          </span>
          <h1 id="welcome-title">
            Welcome back,
            <br />
            <span>Admin.</span>
          </h1>
          <p>
            Good things are cooking. Add new favorites to your menu, keep your
            listings fresh, and stay on top of every order.
          </p>
          <Link className="welcome-primary-link" to="/add">
            Add a new dish <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="welcome-hero__art" aria-hidden="true">
          <span className="welcome-art__spark welcome-art__spark--one">✳</span>
          <span className="welcome-art__spark welcome-art__spark--two">✦</span>
          <div className="welcome-art__plate">
            <span className="welcome-art__food">🥗</span>
          </div>
          <span className="welcome-art__caption">Made with care</span>
        </div>
      </section>

      <section className="welcome-actions" aria-labelledby="welcome-actions-title">
        <div className="welcome-section-heading">
          <div>
            <span className="welcome-section-heading__eyebrow">GET STARTED</span>
            <h2 id="welcome-actions-title">What would you like to do?</h2>
          </div>
          <p>Your everyday tools, all in one place.</p>
        </div>

        <div className="welcome-action-grid">
          {actions.map((action) => (
            <article
              className={`welcome-action ${action.className}`}
              key={action.number}
            >
              <div className="welcome-action__top">
                <span className="welcome-action__icon" aria-hidden="true">
                  {action.icon}
                </span>
                <span className="welcome-action__number">{action.number}</span>
              </div>
              <h3>{action.title}</h3>
              <p>{action.description}</p>
              <Link className="welcome-action__link" to={action.to}>
                {action.label} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Welcome;