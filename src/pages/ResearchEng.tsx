import Webcard from "./../components/Webcard";
import { ALink } from "./Home/Home"

function Research() {

	return (
		<div className="py-2 mx-2 md:px-12">
			<h2 className="text-2xl">
				<div className="mb-2 tracking-wide text-gray-800">
					<span className="text-3xl text-red-800"> R</span>
					esearch
					<span className="text-3xl text-red-800"> E</span>
					ngineering
				</div>
				<div className="w-full h-1 bg-red-800 rounded-lg" />
			</h2>
			<div className="flex my-4 space-x-2">
				<div className="flex flex-wrap w-full h-full text-sm">
					{[{
						name: "imod", title: "(In Submission) iModEst: disentangling -omic impacts on gene expression variation across genes and tissues",
						contribution: "Developed web frontend and backend for a visualization dashboard",
						authors: <div className="text-xs"> Dustin J. Sokolowski, Mingjie Mai, <b>Arnav Verma</b>, Gabriela Morgenshtern, Vallijah Subasri, Hareem Naveed, Maria Yampolsky, Michael D. Wilson, 
						{" "}<ALink
							className="text-blue-800"
							text="Anna Goldenberg"
							href="https://goldenberglab.ca/people.html#openModalAnna"
							/>*  , 
						{" "} <ALink
							className="text-blue-800"
							text="Lauren Erdman"
							href="https://scholar.google.com/citations?user=bSKEpp8AAAAJ&hl=en"
						/>*  {" "}</div>,
						website: <ALink
							className="text-red-800"
							text="https://imodesttool.org"
							href="https://imodesttool.org"
						/>,
						imgSrc: "/reng/imod.png",
						imgAlt: "imodest"
					},
					{
						name: "icu", title: "EuroVis '23 (Short Paper) - RiskFix: Supporting Expert Validation of Predictive Timeseries Models in High-Intensity Settings",
						contribution: "Developed web frontend and backend for a visualization tool for research in the Intensive Care Units (ICUs)",
						authors: <div className="text-xs"> Gabriela Morgenshtern, <b>Arnav Verma</b>, <ALink
							className="text-blue-800"
							text="Sana Tonekaboni"
							href="http://www.cs.toronto.edu/~stonekaboni/"
						/>, Robert Greer, Jürgen Bernard, Mjaye Mazwi, Anna Goldenberg, Fanny Chevalier 
						</div>,
						website: "N/A",
						imgSrc: "/reng/icu.png",
						imgAlt: "icu"
					},
					{
						name: "iplay", title: "(In Preparation) iPlay - Toddlers interventions toward fair and unfair individuals through interactive video interventions",
						contribution: "Developed mobile application and backend for an interactive video interface",
						authors: <> Norman Zeng et al. {" "}</>,
						website: <ALink
							className="text-red-800"
							text="https://teclonline.ca/study/touch/game?mode=manual"
							href="https://teclonline.ca/study/touch/game?mode=manual"
						/>,
						imgSrc: "/reng/iplay.png",
						imgAlt: "iplay"
					},
					{
						name: "pos",
						title: "(Paper Symposium - 2021 SRCD Biennial Meeting) Dissociating Children's Moral Evaluations and Affiliative Decision-Making in Intergroup Exclusion",
						contribution: "Developed web frontend and backend development for a simple children's game",
						authors: <> {" "}
							<ALink
								className="text-blue-800"
								text="Rebekah Gelpi"
								href="http://individual.utoronto.ca/rgelpi/"
							/>,
							Wei Ai, <strong>Arnav Verma</strong>, {" "}
							<ALink
								className="text-blue-800"
								text="William Cunningham"
								href="https://scholar.google.ca/citations?user=U2KY2F8AAAAJ&hl=en&oi=ao"
							/>, {" "}
							<ALink
								className="text-blue-800"
								text="Jessica Sommerville"
								href="https://www.tecl.ca/team"
							/></>,
						website: <ALink
							className="text-red-800"
							text="https://teclonline.ca/study/fairness/game"
							href="https://teclonline.ca/study/fairness/game"
						/>,
						imgSrc: "/reng/pos.png",
						imgAlt: "pos"
					}
					].map((o) => {
						return <Webcard {...o} />
					})}

				</div>
			</div>
		</div>
	);
}

export default Research;
