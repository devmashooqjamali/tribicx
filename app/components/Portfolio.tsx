import ProjectsShowcase from "./ProjectsShowcase";

/* Home page: the first projects of each filter, with a link to all of them */
export default function Portfolio() {
  return (
    <ProjectsShowcase
      limit={7}
      eyebrow={
        <>
          <span className="font-bold">Featured</span> Portfolio
        </>
      }
      title="We Turn Ideas Into Reality"
      intro="Websites, mobile apps, business software and AI products we have designed and built for our clients, from the first idea to launch."
    />
  );
}
