import WindingRoad from "../WindingRoad";

function PageHead({
  title,
  road = false,
  rule = true,
}: {
  title: string;
  road?: boolean;
  rule?: boolean;
}) {
  return (
    <h2 className="text-2xl">
      <div className="mb-2 tracking-wide text-gray-800">
        <span className="text-3xl text-red-800"> {title[0]}</span>
        {title.slice(1)}
      </div>
      {rule && (road ? <WindingRoad /> : <div className="w-full h-1 bg-red-800 rounded-lg" />)}
    </h2>
  );
}

export default PageHead;
