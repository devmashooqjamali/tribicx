import ProjectsShowcase from "./ProjectsShowcase";

/* /portfolio: every project, with the same filters as the home page */
export default function SelectedProjects() {
  return (
    <ProjectsShowcase
      as="h1"
      rise
      eyebrow={
        <>
          Tribicx <span className="font-bold">Projects</span>
        </>
      }
      title="Selected Projects"
      intro="Websites, mobile apps, CRM and custom software, and AI products we have designed and built, each focused on real value for the people who use them and the businesses behind them."
    />
  );
}
