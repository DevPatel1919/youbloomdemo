import { Link } from "react-router-dom";
import { getInitials } from "../utils/getInitials";

function UserCard({ user }) {
  return (
    <Link to={`/users/${user.id}`} className="user-card-link">
      <article className="user-card">
        <div className="user-avatar" aria-hidden="true">
          {getInitials(user.name)}
        </div>
        <h2 className="user-name">{user.name}</h2>
        <p className="user-username">@{user.username}</p>
        <dl className="user-metadata">
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Company</dt>
            <dd>{user.company?.name ?? "Not available"}</dd>
          </div>
          <div>
            <dt>City</dt>
            <dd>{user.address?.city ?? "Not available"}</dd>
          </div>
        </dl>
      </article>
    </Link>
  );
}

export default UserCard;
