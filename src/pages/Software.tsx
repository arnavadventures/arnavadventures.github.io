import Webcard from "../components/Webcard";
import { ALink } from "./Home/Home"

function Software() {

	return (
		<div className="py-6 mx-2 md:px-12">
			<h2 className="text-2xl">
				<div className="mb-2 tracking-wide text-gray-800">
					<span className="text-3xl text-red-800"> S</span>
					oftware
				</div>
				<div className="w-full h-1 bg-red-800 rounded-lg" />
			</h2>
			<div className="flex my-4 space-x-2">
				<div className="flex flex-wrap w-full h-full overflow-x-auto text-sm">
					{[{
						name: "tecls", title: "TECL Online Scheduling Software: Schedule Develomental Psychology Studies with Ease",
						contribution: "Complete implementation for all features.",
						authors: <>  <strong> Arnav Verma </strong></>,
						website: <ALink
							className="text-red-800"
							text="teclonline.ca/scheduling?askAge=true"
							href="https://teclonline.ca/scheduling?askAge=true"
						/>,
						imgSrc: "/software/tecls.png",
						imgAlt: "tecls"
					},
					{
						name: "sdc", title: "SDC Form Organizer: A platform for organizing, visualizing, displaying and parsing SDC Forms",
						contribution: "Developed recursive form parser, display, and visualizer",
						authors: <>  Toby She, Umar Ahmed, <strong> Arnav Verma</strong>, Vinay Komaravolu, Diadem Shoukralla, Ensar I.</>,
						website: <ALink
							className="text-red-800"
							text="dateam-frontend.herokuapp.com"
							href="https://dateam-frontend.herokuapp.com/"
						/>,
						imgSrc: "/software/sdc.png",
						imgAlt: "sdc"
					},
					{
						name: "sparrow",
						title: "Sparrow: Application Prototype for Analyzing League of Legends",
						contribution: "Total oversight and development of the software project.",
						authors: <>  {" "}
							<strong>Arnav Verma</strong>, {" "}
							Yukuan Wu, Yegor Zadniprovskyy</>,
						website: <ALink
							className="text-red-800"
							text="hatchery.engineering.utoronto.ca/team/ sparrow/"
							href="https://hatchery.engineering.utoronto.ca/team/sparrow/"
						/>,
						imgSrc: "/software/sparrow.png",
						imgAlt: "sparrow"
					},
					{
						name: "pos",
						title: "MiddleWay: Local trading platform between China and Canada for general goods",
						contribution: " Total oversight and development of the project.",
						authors: <> {" "}
							<strong>Arnav Verma</strong>, {" "}
							Joshua Friedman, Sean Kong, Brian Cheng</>,
						website: <>N/A</>,
						imgSrc: "/software/midl.png",
						imgAlt: "midl"
					}
					].map((o) => {
						return <Webcard {...o} />
					})}

				</div>
			</div>


		</div>
	);
}

export default Software;