import { ClippedPaperCard } from "./../components/ClippedPaperCard";
import { DraftingSheetCard } from "./../components/DraftingSheetCard";
import WindingRoad from "./../components/WindingRoad";
import { ALink } from "./Home/Home";

const papers = [
  {
    id: "vlm-evaluation-2026",
    name: "res",
    title:
      "Human-centered evaluation of data visualization understanding in vision-language models",
    venue: "Scientific Reports 2026",
    pdf: "/papers/verma_2026_scientific_reports.pdf",
    authors: (
      <>
        <strong>Arnav Verma</strong>,{" "}
        <ALink
          className="text-blue-800"
          text="Kushin Mukherjee"
          href="https://kushinm.com/"
        />
        ,{" "}
        <ALink
          className="text-blue-800"
          text="Christopher Potts"
          href="https://web.stanford.edu/~cgpotts/"
        />
        ,{" "}
        <ALink
          className="text-blue-800"
          text="Elisa Kreiss"
          href="https://www.coalas-lab.com/elisakreiss"
        />
        , and{" "}
        <ALink
          className="text-blue-800"
          text="Judith E. Fan"
          href="https://cogtoolslab.github.io/people.html"
        />
      </>
    ),
    website: (
      <div>
        <ALink
          className="text-red-800"
          text="[code and data]"
          href="https://osf.io/e25mu/?view_only=399daff5a14d4b16b09473cf19043f18"
        />{" "}
        <ALink
          className="text-red-800"
          text="[publisher link]"
          href="https://www.nature.com/articles/s41598-026-68119-z"
        />
      </div>
    ),
    imgSrc: "/research/verma_2026_scientific_reports.png",
    imgAlt: "Study overview: construct task suite, build model suite, evaluate models, and compare models to humans",
  },

  {
    id: "question-difficulty-2025",
    name: "res",
    title:
      "Measuring and predicting variation in the difficulty of questions about data visualizations",
    venue: "CogSci 2025",
    pdf: "/papers/verma_fan_2025_cogsci.pdf",
    authors: (
      <>
        <strong>Arnav Verma</strong> and{" "}
        <ALink
          className="text-blue-800"
          text="Judith E. Fan"
          href="https://cogtoolslab.github.io/people.html"
        />
      </>
    ),
    website: (
      <div>
        <ALink
          className="text-red-800"
          text="[code and data]"
          href="https://github.com/cogtoolslab/viz_item_measures_cogsci2025"
        />{" "}
        <ALink
          className="text-red-800"
          text="[publisher link]"
          href="https://escholarship.org/uc/item/4s10354p"
        />
      </div>
    ),
    imgSrc: "/research/verma_cogsci_2025.png",
    imgAlt: "item sampling procedure",
  },
  {
    id: "literacy-assessments-2025",
    name: "res",
    title:
      "Evaluating convergence between two data visualization literacy assessments",
    venue: "Cognitive Research: Principles and Implications 2025",
    pdf: "/papers/brockbank_verma_2025_cognitive_research.pdf",
    authors: (
      <>
        <ALink
          className="text-blue-800"
          text="Erik Brockbank"
          href="https://www.erikbrockbank.com/"
        />
        , <strong>Arnav Verma</strong>, Hannah Lloyd,{" "}
        <ALink
          className="text-blue-800"
          text="Holly Huey"
          href="https://hollyhuey.github.io/"
        />
        ,{" "}
        <ALink
          className="text-blue-800"
          text="Lace Padilla"
          href="https://www.lacepadilla.com/"
        />
        , and{" "}
        <ALink
          className="text-blue-800"
          text="Judith E. Fan"
          href="https://cogtoolslab.github.io/people.html"
        />
      </>
    ),
    website: (
      <div>
        <ALink
          className="text-red-800"
          text="[code and data]"
          href="https://github.com/cogtoolslab/visualization_literacy_convergent_validity"
        />{" "}
        <ALink
          className="text-red-800"
          text="[publisher link]"
          href="https://link.springer.com/article/10.1186/s41235-025-00622-9"
        />
      </div>
    ),
    imgSrc: "/research/brockbank_cr_2025_design.png",
    imgAlt: "Study design: administering GGR and VLAT assessments and analyzing error patterns",
  },
  {
    id: "human-machine-2024",
    name: "res",
    title:
      "Evaluating human and machine understanding of data visualizations",
    venue: "CogSci 2024",
    pdf: "/papers/verma_2024_cogsci.pdf",
    authors: (
      <>
        <strong>Arnav Verma</strong>,{" "}
        <ALink
          className="text-blue-800"
          text="Kushin Mukherjee"
          href="https://kushinm.com/"
        />
        ,{" "}
        <ALink
          className="text-blue-800"
          text="Christopher Potts"
          href="https://web.stanford.edu/~cgpotts/"
        />
        ,{" "}
        <ALink
          className="text-blue-800"
          text="Elisa Kreiss"
          href="https://www.coalas-lab.com/elisakreiss"
        />
        , and{" "}
        <ALink
          className="text-blue-800"
          text="Judith E. Fan"
          href="https://cogtoolslab.github.io/people.html"
        />
      </>
    ),
    website: (
      <div>
        <ALink
          className="text-red-800"
          text="[code and data]"
          href="https://github.com/cogtoolslab/human-machine-datavis-cogsci"
        />{" "}
        <ALink
          className="text-red-800"
          text="[publisher link]"
          href="https://escholarship.org/uc/item/3bj17411"
        />
      </div>
    ),
    imgSrc: "/research/verma_cogsci_2024.png",
    imgAlt: "Visualizations of humans with coins on top",
  },
  {
    id: "resource-allocation-2023",
    name: "res",
    title:
      "Designing Resource Allocation Tools to Promote Fair Allocation: Do Visualization and Information Framing Matter?",
    venue: "CHI 2023",
    pdf: "/papers/verma_2023_chi.pdf",
    authors: (
      <>
        <strong>Arnav Verma</strong>,{" "}
        <ALink
          className="text-blue-800"
          text="Luiz Morais"
          href="https://luizaugustomm.github.io/"
        />
        ,{" "}
        <ALink
          className="text-blue-800"
          text="Pierre Dragicevic"
          href="http://dragice.fr/"
        />
        , and{" "}
        <ALink
          className="text-blue-800"
          text="Fanny Chevalier"
          href="https://www.fannychevalier.net/"
        />
      </>
    ),
    website: (
      <div>
        <ALink
          className="text-red-800"
          text="[code and data]"
          href="https://osf.io/zrbej"
        />{" "}
        <ALink
          className="text-red-800"
          text="[publisher link]"
          href="https://doi.org/10.1145/3544548.3580739"
        />{" "}
        <ALink
          className="text-red-800"
          text="[demo]"
          href="https://resallocdesign.github.io/"
        />
      </div>
    ),
    
  // (
  //     <ALink
  //       className="text-red-800"
  //       text="https://resallocdesign.github.io/"
  //       href="https://resallocdesign.github.io/"
  //     />
  //   ),
    imgSrc: "/research/resv3.png",
    imgAlt: "Visualizations of humans with coins on top",
  },
  // {
  //   name: "expl",
  //   title:
  //     "(In Preparation) Explorable Causal Graphics: Encouraging Causal Learning via Interaction",
  //   authors: (
  //     <>
  //       {" "}
  //       <strong>Arnav Verma</strong>, Codi Lee*, Mishaal Kandapath*,{" "}
  //       <ALink
  //         className="text-blue-800"
  //         text="Jessica Sommerville"
  //         href="https://www.tecl.ca/team"
  //       />
  //       , and{" "}
  //       <ALink
  //         className="text-blue-800"
  //         text="Fanny Chevalier"
  //         href="https://www.fannychevalier.net/"
  //       />
  //     </>
  //   ),
  //   website: (
  //     <ALink
  //       className="text-red-800"
  //       text="https://arnavverma.com/tapnseek/base"
  //       href="https://arnavverma.com/tapnseek/base"
  //     />
  //   ),
  //   imgSrc: "/research/cas.png",
  //   imgAlt: "cas",
  // },
];

const workshops = [
  {
    id: "unconventional-comm-2026",
    name: "res",
    title:
      "Unconventional communication: making meaning across modalities",
    venue: "CogSci 2026",
    pdf: "/workshops/unconventional_comm_2026_cogsci.pdf",
    authors: (
      <>
        <strong>Arnav Verma</strong>,{" "}
        <ALink
          className="text-blue-800"
          text="Lionel Wong"
          href="https://web.mit.edu/zyzzyva/www/academic.html"
        />,{" "}
        <ALink
          className="text-blue-800"
          text="Matthew Caren"
          href="https://matthewcaren.github.io/"
        />,{" "}
        <ALink
          className="text-blue-800"
          text="Robert D. Hawkins"
          href="https://rdhawkins.com/"
        />,{" "}
        <ALink
          className="text-blue-800"
          text="Arvind Satyanarayan"
          href="https://arvindsatya.com/"
        />, and{" "}
        <ALink
          className="text-blue-800"
          text="Judith E. Fan"
          href="https://cogtoolslab.github.io/people.html"
        />
      </>
    ),
    website: (
      <div>
        <ALink
          className="text-red-800"
          text="[website]"
          href="https://unconventional-communication.github.io/"
        />{" "}
        <ALink
          className="text-red-800"
          text="[proposal]"
          href="/workshops/unconventional_comm_2026_cogsci.pdf"
        />
      </div>
    ),
    imgSrc: "/workshops/unconventional-tangle.png",
    imgAlt: "A tangled line connecting doodles of a music note, speech bubble, pointing hand, ear, pencil, and eye",
  },
   {
    id: "minds-in-the-making-2025",
    name: "res",
    title:
      "Minds in the Making: A workshop for cognitive science and design thinking",
    venue: "CogSci 2025",
    pdf: "/workshops/minds_in_the_making_2025_cogsci.pdf",
    authors: (
      <>
        <ALink
          className="text-blue-800"
          text="Junyi Chu"
          href="https://jchu10.github.io/"
        />, {" "}<strong>Arnav Verma</strong>,{" "}
        <ALink
          className="text-blue-800"
          text="Guy Davidson"
          href="https://guydavidson.me/"
        />
        ,{" "}
        Robbie Fraser, and{" "}
        <ALink
          className="text-blue-800"
          text="Judith E. Fan"
          href="https://cogtoolslab.github.io/people.html"
        />
      </>
    ),
    website: (
      <div>
        <ALink
          className="text-red-800"
          text="[website]"
          href="https://minds-making.github.io/"
        />{" "}
        <ALink
          className="text-red-800"
          text="[proposal]"
          href="/workshops/minds_in_the_making_2025_cogsci.pdf"
        />
      </div>
    ),
    imgSrc: "/workshops/mindsmaking.png",
    imgAlt: "Visualizations of humans with coins on top",
  },
  {
    id: "nightingale-2025",
    name: "res",
    title:
      "Nightingale Workshop: Advancing the science of data and visualization literacy",
    year: 2025,
    authors: (
      <>
      <ALink
          className="text-blue-800"
          text="Kristine Zheng"
          href="https://kristinezheng.github.io/"
        />, {" "}
        <ALink
          className="text-blue-800"
          text="Kushin Mukherjee"
          href="https://kushinm.com/"
        />, {" "}
        <strong>Arnav Verma</strong>, and{" "}
        <ALink
          className="text-blue-800"
          text="Judith E. Fan"
          href="https://cogtoolslab.github.io/people.html"
        />
      </>
    ),
    website: (
      <div>
        <ALink
          className="text-red-800"
          text="[website]"
          href="https://nightingale-labs.github.io/"
        />
      </div>
    ),
    imgSrc: "/workshops/nightingale.png",
    imgAlt: "item sampling procedure",
  },
  {
    id: "coggraph-2024",
    name: "res",
    title:
      "COGGRAPH: Building bridges between cognitive science and computer graphics",
    venue: "CogSci 2024",
    pdf: "/workshops/coggraph_2024_cogsci.pdf",
    authors: (
      <>
        <ALink
          className="text-blue-800"
          text="Kartik Chandra"
          href="https://cs.stanford.edu/~kach/"
        />,{" "}
        <ALink
          className="text-blue-800"
          text="Anne Harrington"
          href="https://persci.mit.edu/people/anne/"
        />,{" "}
        <ALink
          className="text-blue-800"
          text="Katie Collins"
          href="https://collinskatie.github.io/"
        />,{" "}
         <ALink
          className="text-blue-800"
          text="Christopher Kymn"
          href="https://redwood.berkeley.edu/people/chris-kymn/"
        />,{" "}
        <ALink
          className="text-blue-800"
          text="Kushin Mukherjee"
          href="https://kushinm.com/"
        />,{" "}
        <ALink
          className="text-blue-800"
          text="Sean P. Anderson"
          href="https://spascience.github.io/"
        />,{" "}
        <strong>Arnav Verma</strong>,{" "}
        and{" "}
        <ALink
          className="text-blue-800"
          text="Judith E. Fan"
          href="https://cogtoolslab.github.io/people.html"
        />
      </>
    ),
    website: (
      <div>
        <ALink
          className="text-red-800"
          text="[website]"
          href="https://coggraph.github.io/"
        />{" "}
        <ALink
          className="text-red-800"
          text="[proposal]"
          href="/workshops/coggraph_2024_cogsci.pdf"
        />
      </div>
    ),
    imgSrc: "/workshops/coggraph.png",
    imgAlt: "Visualizations of humans with coins on top",
  },
];

const yearOf = (o: { venue?: string; year?: number }) =>
  o.year ?? Number(o.venue?.match(/\d{4}/)?.[0] ?? 0);

// Papers and workshops interleaved, newest first
const entries = [
  ...papers.map((o) => ({ ...o, kind: "paper" as const })),
  ...workshops.map((o) => ({ ...o, kind: "workshop" as const })),
].sort((a, b) => yearOf(b) - yearOf(a));

function Research() {
  return (
    <div className="py-6 mx-2 md:px-12">
      <h2 className="text-2xl">
        <div className="mb-2 tracking-wide text-gray-800">
          <span className="text-3xl text-red-800"> R</span>
          esearch Escapades
        </div>
        <WindingRoad />
      </h2>
      <div className="flex flex-wrap items-start justify-center w-full h-full mt-4 paper-table">
        {entries.map((o, i) =>
          o.kind === "workshop"
            ? <DraftingSheetCard key={o.title} index={i} {...o} />
            : <ClippedPaperCard key={o.title} index={i} {...o} />
        )}
      </div>
    </div>
  );
}

export default Research;
