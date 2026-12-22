import React, { useId } from 'react'
import "./clippedpaper.css";

interface IClippedPaperCard {
	id?: string;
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

// Per-card variation so the stacks look tossed onto the table rather than aligned
const TILTS = [-2.4, 1.8, -1.1, 2.6, -1.7, 1.2];

// Gem paperclip slid over the top-left corner of the stack. The inner tongue sits behind
// the sheets (only visible where it pokes past the paper edge); the outer loop sits on top.
const CLIP_WIRE = {
	back: "M3 24 V7 A2.75 2.75 0 0 1 8.5 7 V33",
	front: "M8.5 33 A4.25 4.25 0 0 1 0 33 V5 A5.25 5.25 0 0 1 10.5 5 V26",
}

const PaperClip: React.FC<{ layer: "back" | "front" }> = ({ layer }) => {
	const id = useId()
	const wire = CLIP_WIRE[layer]
	return (
		<svg className={`paper-clip paper-clip--${layer}`} viewBox="-3 -3 18 44" aria-hidden="true">
			<defs>
				<filter id={`${id}-soft`} x="-50%" y="-50%" width="200%" height="200%">
					<feGaussianBlur stdDeviation="0.7" />
				</filter>
			</defs>
			<path d={wire} transform="translate(1 1.4)" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="1.3" filter={`url(#${id}-soft)`} />
			<path d={wire} fill="none" stroke="#6b7280" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
			<path d={wire} fill="none" stroke="#d1d5db" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" />
			<path d={wire} transform="translate(-0.2 -0.2)" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="0.3" strokeLinecap="round" />
		</svg>
	)
}

const ClippedPaperCard: React.FC<IClippedPaperCard & { index?: number }> = (props) => {
	const o = props
	const tilt = TILTS[(props.index ?? 0) % TILTS.length]

	return (
		<div id={o.id} className="paper-stack scroll-mt-8" style={{ "--tilt": `${tilt}deg` } as React.CSSProperties}>
			<PaperClip layer="back" />
			<div className="paper-sheet paper-sheet--back2" />
			<div className="paper-sheet paper-sheet--back1" />
			<div className="paper-sheet paper-sheet--front journal">
				{o.venue && <div className="journal-running-head">
					<em>{o.venue}</em>
					{o.pdf && <a target="_blank" rel="noreferrer" href={o.pdf}>PDF</a>}
				</div>}
				<h3 className="journal-title">
					{o.pdf ? <a target="_blank" rel="noreferrer" href={o.pdf}>{o.title}</a> : o.title}
				</h3>
				<div className="journal-authors">{o.authors}</div>
				{props.contribution && <>
					<div className="journal-label">Contribution</div>
					<div className="journal-body">{o.contribution}</div>
				</>}
				<div className="journal-section">
					<div className="journal-body">{o.website}</div>
				</div>
				<figure className="journal-figure">
					<img
						style={{ maxHeight: "15em" }}
						className="mx-auto paper-print"
						src={o.imgSrc}
						alt={o.imgAlt}
					/>
				</figure>
			</div>
			<PaperClip layer="front" />
		</div>
	)
}

export default ClippedPaperCard
