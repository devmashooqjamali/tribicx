import Image from "next/image";

/**
 * Opening screen on a full page load: the logo fills with colour, then the screen lifts.
 * It is only CSS, so it always goes away, even before or without JavaScript.
 */
export default function PageLoader() {
  return (
    <div className="page-loader" aria-hidden="true">
      <div className="relative">
        <Image src="/assets/img/logo.png" alt="" width={177} height={42} preload className="w-52 opacity-20" />
        <Image src="/assets/img/logo.png" alt="" width={177} height={42} preload className="page-loader-logo absolute inset-0 w-52" />
      </div>
      <span className="page-loader-track">
        <span className="page-loader-bar" />
      </span>
    </div>
  );
}
