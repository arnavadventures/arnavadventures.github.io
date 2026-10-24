import CommDiagram from "../../components/CommDiagram";
import GalleryScene from "../../components/GalleryScene";
import { PageHead } from "../../components/PageHead";
import Timeline from "../../components/Timeline";
import Research from "../Research";
import "./home.css";

function Home() {
  return (
    <div id="home" className="text-gray-800">
      <div className="w-full py-4">
        <AboutMe />
        <Section to="/research">
          <Research />
        </Section>
        {/* <Section to="/cogsci">
          <Software />
        </Section> */}
        <div className="px-4 mx-2 mt-4 md:mx-12">
          <GalleryScene />
        </div>
      </div>
    </div>
  );
}

function Section(props: { children: JSX.Element; to: string }) {
  const { children } = props;

  return (
    <div className="w-full md:my-1 md:px-2 ">
      <div className="mb-2 overflow-hidden rounded-md ">{children}</div>
      {/* <Link
        to={to}
        className="ml-16 text-red-800 cursor-pointer hover:underline"
      >
        Show more...
      </Link> */}
    </div>
  );
}

// Small brand marks for the contact list
const ICONS = {
  github: {
    color: "#181717",
    viewBox: "0 0 16 16",
    d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z",
  },
  bluesky: {
    color: "#1185FE",
    viewBox: "0 0 24 24",
    d: "M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 01-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z",
  },
  x: {
    color: "#000000",
    viewBox: "0 0 24 24",
    d: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
  scholar: {
    color: "#4285F4",
    viewBox: "0 0 24 24",
    d: "M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z",
  },
  cv: {
    color: "#b91c1c",
    viewBox: "0 0 24 24",
    d: "M6 2h8l6 6v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zM8 13v1.5h8V13zM8 16.5V18h8v-1.5zM8 9.5V11h4V9.5z",
  },
  email: {
    color: "#991b1b",
    viewBox: "0 0 24 24",
    d: "M2 5.5A1.5 1.5 0 013.5 4h17A1.5 1.5 0 0122 5.5v13a1.5 1.5 0 01-1.5 1.5h-17A1.5 1.5 0 012 18.5v-13zm2.2.9L12 12.3l7.8-5.9-.1-.4H4.3l-.1.4zM4 8.9V18h16V8.9l-8 6.1-8-6.1z",
  },
};

function ContactIcon({ name, gap = "mr-1.5" }: { name: keyof typeof ICONS; gap?: string }) {
  const { color, viewBox, d } = ICONS[name];
  return (
    <svg
      viewBox={viewBox}
      width={16}
      height={16}
      fill={color}
      className={`inline-block ${gap} align-[-3px]`}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export function ALink({
  className,
  href,
  text,
}: {
  className: string;
  href: string;
  text: string;
}) {
  return (
    <a
      className={className + " underline"}
      target="_blank"
      rel="noreferrer"
      href={href}
    >
      {text}
    </a>
  );
}

function AboutMe() {
  return (
    <div className="px-4 mx-2 mt-4 md:mx-12">
      <PageHead title="About Me" rule={false} />
      <div className="flex flex-col md:flex-row">
        <div className="flex flex-col w-full text-sm">
          <span className="mt-4">
            I am currently a PhD student at{" "}
            <ALink
              className="text-red-800"
              text="MIT CSAIL"
              href={"https://www.csail.mit.edu/"}
            />{" "}
            primarly in{" "}
            <ALink
              className="text-red-800"
              text="MIT Visualization Group"
              href={"https://vis.csail.mit.edu/"}
            />
            . I study communication through multi-modal coordination.<br />
            <br />
            <span className="font-semibold">
              What I've been thinking about recently:
            </span>
            <ul className="mt-1 ml-5 list-disc">
              <li>
                How do people make rational use of their communicative
                resources?
              </li>
              <li>What are the computational ingredients of communication?</li>
              <li>
                How do we formalize this in machine communication (e.g., how
                can LLMs communicate proofs like lecturers that use diagrams
                and gestures)?
              </li>
            </ul>
            <div className="max-w-3xl">
              <CommDiagram />
            </div>
            I've lived in so many places in the past! Here's the journey so far:
            <div className="w-full">
              <Timeline />
            </div>
            <br />
          </span>
                  <br />
          <p>
            Keep tabs on my{" "}
            <a
              className="text-red-700 font-semibold whitespace-nowrap border-b border-current"
              target="_blank"
              rel="noreferrer"
              href="/Arnav_Verma_CV.pdf"
            >
              <ContactIcon name="cv" gap="mr-0.5" />
              CV
            </a>{" "}
            for more info!
            You can also follow me at: <br /> <div className="p-2" />

            <ContactIcon name="github" />Github:{" "}
            <ALink
              className="text-red-700"
              text="github.com/vermaarn"
              href="https://www.github.com/vermaarn"
            />{" "}
            <br />
            <ContactIcon name="bluesky" />BlueSky:{" "}
            <ALink
              className="text-red-700"
              text="bsky.app/profile/arnavverma.bsky.social"
              href="https://bsky.app/profile/arnavverma.bsky.social"
            />{" "}
            <br />
            <ContactIcon name="x" />X:{" "}
            <ALink
              className="text-red-700"
              text="x.com/ArnavVerma0_0"
              href="https://x.com/ArnavVerma0_0"
            />{" "}
            <br />
            <ContactIcon name="scholar" />Google Scholar:{" "}
            <ALink
              className="text-red-700"
              text="Arnav Verma"
              href="https://scholar.google.ca/citations?user=9KFdv9IAAAAJ&hl=en&oi=ao"
            />{" "}
            <br />
            <ContactIcon name="email" />Email:{" "}
            <span className="text-red-800">
              {" "}
              arnavv [at] mit [dot] edu{" "}
            </span>{" "}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
