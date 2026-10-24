function CV() {
  return (
    <div className="py-6 mx-2 md:px-12">
      <h2 className="text-2xl ">
        <div className="mb-2 tracking-wide text-gray-800">
          <span className="text-3xl text-red-800"> R</span>
          esume
        </div>
        <div className="w-full h-1 bg-red-800" />
      </h2>

      <div className="flex flex-col p-6 space-x-6">
        <h3 className="ml-6 text-xl">
          <span className="text-red-600">{"> "}</span> Education
        </h3>
        <p className="mt-2 ">
          I finished my Bachelors of Science (BSc) at the University of Toronto,
          from Sept. 2016 to May 2021. <br /> I have a major (a specialist, if
          you know what that means) in Computer Science, a minor in Statistics,
          and a minor in Math. <br /> <br />
          I am going to be starting my Masters of Science (MSc) at the
          University of Toronto as well, starting Sept. 2021. <br />I will be
          still be studying Computer Science, at the Dynamic Graphics Project
          Lab under the supervision of Dr. Fanny Chevalier. <br /> Specifcally,
          I hope to mix techinques in information visualization, human-computer
          interaction and cognitive science for my research.
        </p>
      </div>
      <div className="flex flex-col p-6 space-x-6">
        <h3 className="ml-6 text-xl">
          <span className="text-red-600">{"> "}</span> Work
        </h3>
        <p className="mt-2 ">
          I have worked as the (sole) software developer at the Toronto Early
          Cognition Lab (TECL) at the University of Toronto, from June 2020.{" "}
          <br /> Some of my work is as follows:{" "}
        </p>
        <ul className="pl-10 list-disc">
          <li>
            Implemented online cognitive science experiments for infants and
            children under Principal Investigator Dr. Jessica Sommerville and
            her PhD students.
          </li>
          <li>
            Responsible for communicating with all senior lab members / part of
            senior lab team
          </li>
          <li>
            Built all web infrastructure utilizing MERN stack with Typescript
            for online experiments. (teclonline.ca)
          </li>
          <li>
            Built internal scheduling system and internal dashboard for lab
            members and experiment participants.
          </li>
        </ul>
        <br /> <br />{" "}
        <p className="">
          I also tried to run a startup for around 4 months based on video game
          analysis called Sparrow from Sept. 2019 - Dec. 2019. Here are a few
          things that I worked on:{" "}
        </p>
        <ul className="pl-10 list-disc">
          <li>
            Developed application prototype for analyzing the video game League
            of Legends. Implemented in-game screen capture to predict player
            mistakes and give post-gameplay feedback.
          </li>
          <li>
            Assisted in building business plan and pitch deck for potential
            investors and pitch competitions.
          </li>
          <li>
            Accepted in The Entrepreneurship Hatchery Accelerator (NEST program,
            2019 cohort) / 2nd place in demo day.
          </li>
          <li>
            Used Electron, Vue, Apollo GraphQL Client, and TailwindCSS as
            frontend tools. Used Node.js, Prisma, AWS S3/EC2/RDS, and PyTorch as
            backend tools.
          </li>
        </ul>
      </div>
      <div className="flex flex-col p-6 space-x-6">
        <h3 className="ml-6 ">
          <span className="text-red-600">{"> "}</span> Research
        </h3>
      </div>
      <div className="flex flex-col p-6 space-x-6">
        <h3 className="ml-6 ">
          <span className="text-red-600">{"> "}</span> Personal Projects
        </h3>
      </div>
    </div>
  );
}

export default CV;
