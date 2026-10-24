import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./infocard.css";
interface IInfoCardProps {
  title: string;
  visualEl: JSX.Element;
  link: string;
}

function InfoCard(props: IInfoCardProps) {
  const { title, visualEl, link } = props;
  const location = useLocation();
  const [isHighlighted, setHighlighted] = useState(false);
  useEffect(() => {
    const higlightChoice = (path: string) => {
      if (path === link) {
        setHighlighted(true);
      } else {
        setHighlighted(false);
      }
    };
    higlightChoice(location.pathname);

    // hist.listen((location) => higlightChoice(location.pathname));
  }, [location, link]);

  return (
    <Link to={link}>
      <div
        className={`w-16 rounded-lg cursor-pointer  
      ${
        isHighlighted
          ? " border-red-800 border-2 text-red-800 bg-red-100 hover:border-red-800"
          : " border-blue-100 border-2 bg-blue-100 hover:border-gray-400 hover:border-3 hover:text-red-800 hover:bg-red-100"
      }`}
      >
        <div className="flex justify-center bg-white rounded-lg">
          {visualEl}
        </div>

        <div className="text-center">
          <div className="text-xs font-bold text-gray-800">
            <span className="text-sm text-center text-red-800">
              {title.charAt(0)}
            </span>
            {title.substring(1)}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default InfoCard;
