import { Wordmark } from "./Header";

// Écran d'ouverture : le logo apparaît au centre sur le beige, puis le rideau remonte.
// Tout est en CSS (voir .cafe-loader dans globals.css) : il disparaît même si le JavaScript ne charge pas.
export default function Loader() {
  return (
    <div className="cafe-loader fixed inset-0 z-[100] grid place-items-center bg-creme" aria-hidden>
      <div className="cafe-loader-logo">
        <Wordmark className="text-[clamp(1.6rem,5vw,2.6rem)]!" />
      </div>
    </div>
  );
}
