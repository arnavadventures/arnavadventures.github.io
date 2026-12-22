import React from 'react'
import "./draftingsheet.css";

interface IDraftingSheetCard {
	id?: string;
	name: string;
	title: string;
	venue?: string;
	pdf?: string;
	authors: JSX.Element;
	website: JSX.Element | string;
	imgSrc: string;
	imgAlt: string;
}

// Sheets are taped down slightly off-square, the way they end up on a real drafting table
const TILTS = [-1.2, 0.9, -0.6, 1.4, -1.0, 0.5];

// Grid reference marks printed in the sheet margin
const COLS = ["1", "2", "3"];
const ROWS = ["A", "B", "C", "D"];

const DraftingSheetCard: React.FC<IDraftingSheetCard & { index?: number }> = (props) => {
	const o = props
	const i = props.index ?? 0
	const tilt = TILTS[i % TILTS.length]

	return (
		<div id={o.id} className="drafting-sheet scroll-mt-8" style={{ "--tilt": `${tilt}deg` } as React.CSSProperties}>
			<span className="drafting-tape drafting-tape--left" aria-hidden="true" />
			<span className="drafting-tape drafting-tape--right" aria-hidden="true" />

			<div className="drafting-refs drafting-refs--cols" aria-hidden="true">
				{COLS.map((c) => <span key={c}>{c}</span>)}
			</div>
			<div className="drafting-refs drafting-refs--rows" aria-hidden="true">
				{ROWS.map((r) => <span key={r}>{r}</span>)}
			</div>

			<div className="drafting-frame">

				<div className="drafting-titleblock">
					<div className="drafting-cell">
						<h3 className="drafting-title">
							{o.pdf ? <a target="_blank" rel="noreferrer" href={o.pdf}>{o.title}</a> : o.title}
						</h3>
					</div>
					<div className="drafting-cell">
						<div className="drafting-body">{o.authors}</div>
					</div>
					<div className="drafting-cell drafting-cell--split">
						{o.venue && <div>
							<div className="drafting-body">{o.venue}</div>
						</div>}
						<div className="drafting-refs-cell">
							<div className="drafting-body drafting-links">{o.website}</div>
						</div>
					</div>
				</div>
				<figure className="drafting-drawing">
					<img className="drafting-print" src={o.imgSrc} alt={o.imgAlt} />
					<figcaption className="drafting-caption">
						<span className="drafting-stamp">Workshop proposal</span>
					</figcaption>
				</figure>
			</div>
		</div>
	)
}

export default DraftingSheetCard
