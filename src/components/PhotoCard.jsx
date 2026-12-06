// Your photo at the top right
import { profile } from "../data/profile.js";

export default function PhotoCard() {
  return (
    <figure className="portrait reveal">
      <div className="portrait-frame">
        <img src={profile.photo} alt={profile.name} />
      </div>
    </figure>
  );
}