// Friendly redirect card for unknown routes / modules / lessons.
import { Link } from "react-router-dom";

const COPY = {
  route: {
    title: "That page isn't in the manual",
    body: "The road you followed doesn't lead anywhere we've printed yet.",
  },
  module: {
    title: "No such module",
    body: "That module number isn't part of the course.",
  },
  lesson: {
    title: "No such lesson",
    body: "That lesson id isn't in the curriculum.",
  },
};

export default function NotFound({ kind = "route" }) {
  const c = COPY[kind] || COPY.route;
  return (
    <div className="page empty-page">
      <div className="empty-card dashed">
        <span className="eyebrow">Wrong turn</span>
        <h1 className="empty-title">{c.title}</h1>
        <p className="empty-body">{c.body}</p>
        <Link to="/" className="btn btn-primary">
          Back to the logbook
        </Link>
      </div>
    </div>
  );
}
