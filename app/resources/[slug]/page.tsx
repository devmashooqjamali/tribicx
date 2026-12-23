import { infoRoute } from "../../lib/infoRoute";

// The whole page depends on the slug in the address, so there is no shared shell to show first.
export const instant = false;

const route = infoRoute("resources");
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
