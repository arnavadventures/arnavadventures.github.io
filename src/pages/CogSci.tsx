import { useEffect, useMemo, useState } from "react";
import Papa from "papaparse";
import { VegaLite } from "react-vega";
// import pub_info from "./cogsci_all/pub_info_dfs.json"
import author_info from "./cogsci_all/author_df.json";

const fetchData = async (url: string) => {
  const response: any = await fetch(url);
  const reader = response.body.getReader();
  const result = await reader.read(); // raw array
  const decoder = new TextDecoder("utf-8");
  const csv = decoder.decode(result.value); // the csv text
  const results = Papa.parse(csv, { header: true }); // object with { data, errors, meta }
  return results.data as any;
};

const CSVReader = () => {
  const [authorData, setAuthorData] = useState([]);
  const [hoveredName, setHoveredName] = useState<any[] | null>(null);
  const [authorName, setAuthorName] = useState<string>("");
  const [selectedTitle, setSelectedTitle] = useState<string>("");
  // const [all_data, setAllData]
  useEffect(() => {
    setAuthorName("Tom Griffiths");
    setSelectedTitle("Higher cognition in large language models");
    setHoveredName(author_info["Tom Griffiths"]);
  }, []);

  useEffect(() => {
    const readData = async () => {
      const author_df = await fetchData("/cogsci24/author_count.csv");
      setAuthorData(author_df);
    };

    readData();
    // array of objects
  }, []);

  const handleMouseEnter = (name: any) => {
    setHoveredName((author_info as any)[name]);
    setAuthorName(name);
  };

  return (
    <div className="container mx-auto py-4">
      <div className="flex ">
        <div className="flex flex-col space-y-4">
          <div className="overflow-y-scroll h-64 w-full">
            <div className="relative overflow-hidden">
              <table className="w-full bg-white rounded-lg">
                <thead className="bg-gray-200 sticky top-0 z-10 text-left">
                  <tr>
                    {authorData.length > 0 &&
                      ["Name", "Institution"].map((key) => (
                        <th
                          key={key}
                          className="py-2 px-4 border-b-2 border-gray-300 "
                        >
                          {key}
                        </th>
                      ))}
                  </tr>
                </thead>
                <tbody>
                  {authorData.map((row, rowIndex) => (
                    <tr
                      className={`${
                        hoveredName && authorName === row["name"]
                          ? "bg-blue-100"
                          : "hover:bg-blue-50"
                      } text-left cursor-pointer`}
                      // onMouseEnter={() =>
                      //   handleMouseEnter(row["name"])
                      // }
                      onClick={() => handleMouseEnter(row["name"])}
                      // onMouseLeave={handleMouseLeave}
                      key={rowIndex}
                    >
                      {Object.values(row).map(
                        (value: any, colIndex) =>
                          colIndex != 0 && colIndex != 3 && (
                            <td
                              key={colIndex}
                              className="py-2 px-4 border-b border-gray-200"
                            >
                              {value}
                            </td>
                          )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <ScatterPlot selectedTitle={selectedTitle} />
        </div>
        <div className="h-screen overflow-x-hidden w-full  my-12 -mt-0">
          {hoveredName && (
            <div className=" mx-4 p-2 border border-gray-200 rounded-lg w-full overflow-y-scroll ">
              <h2 className="text-xl font-bold mb-2">
                {hoveredName.length > 1 && hoveredName[0]["name"]}
              </h2>
              <ul>
                {hoveredName != null &&
                  hoveredName.map((item: any, index: any) => {
                    if (item["conference"] != "cogsci24") {
                      return <></>;
                    }
                    return (
                      <li
                        key={index}
                        onClick={() => {
                          setSelectedTitle(item["pub"]);
                        }}
                        // onMouseLeave={() => setSelectedTitle("")}
                        className={`mb-2 ${
                          selectedTitle === item["pub"]
                            ? "bg-gray-200"
                            : "hover:bg-gray-100"
                        } p-2 rounded-lg cursor-pointer`}
                      >
                        <p>
                          <strong>Article:</strong> {item.pub}{" "}
                          <a
                            className="text-blue-400 underline cursor-pointer"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={item["pub_link"]}
                          >
                            [Link]{" "}
                          </a>
                        </p>
                      </li>
                    );
                  })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ScatterPlot: React.FC<{ selectedTitle: string }> = ({
  selectedTitle,
}) => {
  const [values, setValue] = useState([]);
  useEffect(() => {
    const readData = async () => {
      const cluster_values = await fetchData("/cogsci24/sbert_clusters.csv");

      setValue(cluster_values);

      
    };

    readData();
    // array of objects
  }, []);

  const scatterPlotSpec: any = useMemo(() => {
    return {
      $schema: '"https://vega.github.io/schema/vega-lite/v5.17.0.json',
      description: "A scatter plot with a highlighted point.",
      data: {
        values,
      },
      width: "800",
      height: "400",
      mark: { type: "circle" },
      encoding: {
        color: {
          field: "cluster",
          type: "nominal",
          scale: {
            domain: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
            range: [
              "#4e79a7", // Blue
              "#f28e2b", // Orange
              "#e15759", // Red
              "#76b7b2", // Teal
              "#59a14f", // Green
              "#edc949", // Yellow
              "#af7aa1", // Purple
              "#ff9da7", // Pink
              "#9c755f", // Brown
              "#bab0ab", // Gray
            ],
          },
        },
        tooltip: [
          { field: "title", type: "nominal", title: "Title" },
          { field: "abstract", type: "nominal", title: "Abstract" },
        ],
        x: { field: "UMAP1", type: "quantitative" },
        y: { field: "UMAP2", type: "quantitative" },
        href: { field: "pub_link" },
        size: {
          condition: {
            test: `datum.title === "${selectedTitle}"`,
            value: 600, // Size for the highlighted point
          },
          value: 60, // Size for the other points
        },
      },
      params: [
        {
          name: "param_1",
          select: { type: "interval", encodings: ["x", "y"] },
          bind: "scales",
        },
      ],
    };
  }, [values, selectedTitle]);

  return (
    <div key={values.length}>
      {scatterPlotSpec && selectedTitle && <VegaLite key={values.length} spec={scatterPlotSpec} />}
      {/* <button onClick={() => setHighlightedPoint({ a: 2, b: 7 })}>
        Highlight {`{ a: 2, b: 7 }`}
      </button>
      <button onClick={() => setHighlightedPoint({ a: 3, b: 4 })}>
        Highlight {`{ a: 3, b: 4 }`}
      </button>
      <button onClick={() => setHighlightedPoint({ a: 1, b: 3 })}>
        Highlight {`{ a: 1, b: 3 }`}
      </button> */}
    </div>
  );
};

export default CSVReader;
