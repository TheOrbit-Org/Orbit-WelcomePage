"use client";

const routes = [
  { title: "Request a project estimate (Custom Build / Setup)", subject: "Project Estimate Inquiry" },
  { title: "Product question (Orbit Finds / Rushes / OrbitDeck)", subject: "Product question" },
  { title: "Technical support", subject: "Technical support" },
  { title: "Feedback or an idea", subject: "Feedback or an idea" },
];

export default function SupportClient() {
  return (
    <div className="support-routes">
      {routes.map((route, index) => (
        <a
          className="support-route"
          key={route.subject}
          href={`mailto:admin@theorbit.in?subject=${encodeURIComponent(route.subject)}`}
        >
          <span>0{index + 1}</span>
          <strong>{route.title}</strong>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}
