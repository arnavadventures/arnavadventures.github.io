import React from 'react'

interface IWebCard {
	name: string;
	title: string;
	venue?: string;
	pdf?: string;
	authors: JSX.Element;
	website: JSX.Element | string;
	imgSrc: string;
	imgAlt: string;
	contribution?: string
}

const Webcard: React.FC<IWebCard> = (props) => {
	const o = props

	return (
		<div
			style={{ width: "28em" }}
			className={"ml-2 mb-2 p-2 rounded-lg border-2 hover:border-red-700 flex flex-col text-sm"}>
			<div>
				<div style={{ minHeight: "4rem" }} className="px-2 py-1 bg-gray-100 rounded-lg">
					{o.title}
					{o.venue && <> (<em>{o.venue}</em>{o.pdf && <>, <a className="text-red-800 underline" target="_blank" rel="noreferrer" href={o.pdf}>PDF</a></>})</>}
				</div>
				<div className="flex mt-1">
					Authors
					<div className="w-full h-1 mx-2 my-2 bg-red-300 rounded-lg" />
				</div>
				<div className="h-16 px-2 py-1 rounded-lg">
					{o.authors}
				</div>
				{props.contribution && <><div className="flex mt-1">
					Contribution
					<div className="w-full h-1 mx-2 my-2 bg-red-400 rounded-lg" />
				</div>
					<div className="px-2 py-1 mb-1 rounded-lg ">
						{o.contribution}
					</div>
				</>}

				<div className="flex mt-1">
					Information
					<div className="w-full h-1 mx-2 my-2 bg-red-500 rounded-lg" />
				</div>
				<div className="px-2 py-1 rounded-lg ">
					{o.website}
				</div>
			</div>
			<img
				style={{ maxHeight: "18em"}}
				className="mx-auto my-auto rounded-sm"
				src={o.imgSrc}
				alt={o.imgAlt}
			/>
		</div>
	)
}

export default Webcard