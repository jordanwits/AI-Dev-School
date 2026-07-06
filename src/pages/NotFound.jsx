// Friendly redirect card for unknown routes / modules / lessons.
import { Link } from "react-router-dom";

const COPY = {
  route: {
    title: "That page isn't in the manual",
    body: "The road you followed doesn't lead anywhere we've printed yet.",
  },
  course: {
    title: "No such course",
    body: "That course isn't on the library shelf. Pick one from the home page.",
  },
  module: {
    title: "No such module",
    body: "That module number isn't part of this course.",
  },
  lesson: {
    title: "No such lesson",
    body: "That lesson id isn't in this course's curriculum.",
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
          Back to the library
        </Link>
      </div>
    </div>
  );
}
