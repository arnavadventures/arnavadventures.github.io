import React from "react";
import { Link } from "react-router-dom";

interface IBlogCardProps {
  title: string;
  description: string | JSX.Element;
  lastUpdated: string;
  tags?: string[];
  internalLink?: string;
  link?: string;
}

export const BlogCard: React.FC<IBlogCardProps> = (props) => {
  const { title, description, tags, lastUpdated, internalLink, link } = props;

  return (
    <CardContainer
      className="mt-2 ml-4 overflow-hidden bg-gray-100 border-2 border-gray-300 rounded-lg shadow-lg md:w-72 hover:border-gray-400 hover:border-3"
      internalLink={internalLink}
      link={link}
    >
      <div className="h-64 px-1 py-1 overflow-y min-h-64">
        <div className="text-sm font-bold text-red-800 underline">{title}</div>
        <p className="text-xs text-red-900">
          {"> "}Modified: {lastUpdated}
        </p>
        <p className="mt-1 text-xs text-gray-700">{description}</p>
      </div>
      <div className="px-2 space-x-2 text-xs text-red-800 bg-gray-100 min-h-6">
        {tags &&
          tags.map((tag, idx) => {
            return (
              <span
                key={idx}
                className="inline-block px-2 my-1 bg-blue-100 border-2 border-blue-400 rounded-full p1"
              >
                {tag}
              </span>
            );
          })}
      </div>
    </CardContainer>
  );
};

const CardContainer = (props: {
  children: React.ReactNode;
  link?: string;
  internalLink?: string;
  className: string;
}) => {
  if (props.link) {
    return (
      <a
        className={props.className}
        href={props.link}
        target="_blank"
        rel="noreferrer"
      >
        {props.children}
      </a>
    );
  } else if (props.internalLink) {
    return (
      <Link className={props.className} to={props.internalLink}>
        {props.children}
      </Link>
    );
  }
  return <div className={props.className}>{props.children}</div>;
};
