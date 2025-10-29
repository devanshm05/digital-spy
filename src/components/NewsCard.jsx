import "./NewsCard.css";

export default function NewsCard({ category, title, description, source, image, url }) {
  return (
    <div className="news-card">
      <img src={image} alt={title} />
      <span className="category">{category}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="bottom">
        <span className="source">{source}</span>
        <a href={url || "#"} target="_blank" rel="noopener noreferrer" className="auth-link">
          Source ↗
        </a>
      </div>
    </div>
  );
}
