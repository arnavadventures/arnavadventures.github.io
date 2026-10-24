import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
// import jsonDataDf from "./cogsci_all/agg_combined_df.json"

type DataRow = {
  item_str: string;
  image_link: string;
  combined_responses: string;
  Human: number;
  Model: number;
  agent_diff: number;
  agent_sum: number;
  test_type: string;
  chart_type: string;
  task_category: string;
};

const testTypes = [
  "ggr",
  "vlat",
  "calvi",
  "holf",
  "holf2",
  "chartqa-test-continuous-human",
];

const chartTypesOrignal = [
  "bar",
  "stacked-bar",
  "100-stacked-bar",
  "line",
  "pie",
  "area",
  "stacked-area",
  "dot-plot",
  "scatter",
  "bubble",
  "map",
  "histogram",
  "treemap",
];

const taskCategoryOrignal = [
  "level-1",
  "level-2",
  "level-3",
  "retrieve-value",
  "find-extremum",
  "determine-range",
  "find-correlations-trends",
  "make-comparisons",
  "characterize-distribution",
  "find-anomolies",
  "find-clusters",
  "find-correlations/trends",
  "make-predictions",
  "aggregate-values",
  "predict-trend",
  "na",
];

const ChartSix: React.FC = () => {
  const [rows, setRows] = useState<DataRow[]>([]);
  const [filteredRows, setFilteredRows] = useState<DataRow[]>([]);
  const [sortedRows, setSortedRows] = useState<DataRow[]>([]);
  const [sortColumn, setSortColumn] = useState<keyof DataRow | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [activeFilters, setActiveFilters] = useState({
    test_type: null as string | null,
    chart_type: null as string | null,
    task_category: null as string | null,
  });
  const [hiddenClasses, setHiddenClasses] = useState<string[]>([]);
  const [chartTypes, setChartTypes] = useState<string[]>(chartTypesOrignal);
  const [taskCategory, setTaskCategory] =
    useState<string[]>(taskCategoryOrignal);

  useEffect(() => {
    if (activeFilters.test_type) {
      const filteredRows = rows.filter(
        (row) => row.test_type === activeFilters.test_type
      );
      const uniqueTaskCategories = new Set(
        filteredRows.map((row) => row.task_category)
      );
      setTaskCategory(Array.from(uniqueTaskCategories));

      const uniqueChartTypes = new Set(
        filteredRows.map((row) => row.chart_type)
      );
      setChartTypes(Array.from(uniqueChartTypes))
    } else {
      setTaskCategory(taskCategoryOrignal);
      setChartTypes(chartTypesOrignal);
    }
  }, [activeFilters]);

  const toggleHiddenClass = (className: string) => {
    setHiddenClasses((prev) =>
      prev.includes(className)
        ? prev.filter((cls) => cls !== className)
        : [...prev, className]
    );
  };

  useEffect(() => {
    const setRowData = async () => {
      const json = await toast.promise(
        import("./cogsci_all/agg_combined_df.json"),
        {
          loading: "Loading",
          success: "Got the data!",
          error: "Error when fetching",
        },
        {
          style: {
            minWidth: "250px",
          },
          success: {
            duration: 3000,
            icon: "🔥",
          },
        }
      );
      const jsonData = json.default as DataRow[];
      // const jsonData = jsonDataDf as DataRow[];
      setRows(jsonData);
      setFilteredRows(jsonData); // Initialize filtered rows
      setSortedRows(jsonData); // Initialize sorted rows
    };

    setRowData();
  }, []);

  const handleSort = (column: keyof DataRow) => {
    const order = sortColumn === column && sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(order);
    setSortColumn(column);

    const sorted = [...filteredRows].sort((a, b) => {
      if (a[column] < b[column]) return order === "asc" ? -1 : 1;
      if (a[column] > b[column]) return order === "asc" ? 1 : -1;
      return 0;
    });
    setSortedRows(sorted);
  };

  useEffect(() => {
    // Apply all active filters
    let filtered = [...rows];
    if (activeFilters.test_type) {
      filtered = filtered.filter(
        (row) => row.test_type === activeFilters.test_type
      );
    }
    if (activeFilters.chart_type) {
      filtered = filtered.filter(
        (row) => row.chart_type === activeFilters.chart_type
      );
    }
    if (activeFilters.task_category) {
      filtered = filtered.filter(
        (row) => row.task_category === activeFilters.task_category
      );
    }
    setFilteredRows(filtered);
    setSortedRows(filtered);
  }, [activeFilters, rows]);

  // const handleFilter = (type: string | null) => {
  //   setFilterType(type);

  //   const filtered = type ? rows.filter((row) => row.test_type === type) : rows; // Show all if no filter is ChartSixlied
  //   setFilteredRows(filtered);
  //   setSortedRows(filtered); // Update sorted rows with the filtered data
  // };
  const handleFilter = (
    filterType: "test_type" | "chart_type" | "task_category",
    value: string | null
  ) => {
    setActiveFilters((prevFilters) => ({
      ...prevFilters,
      [filterType]: value,
    }));
  };

  const renderCombinedResponses = (responses: string) => {
    return <div dangerouslySetInnerHTML={{ __html: responses }}></div>;
  };

  const renameSortingType = (type: string) => {
    if (type === "Human") {
      return "Human Accuracy";
    } else if (type === "Model") {
      return "Model Accuracy";
    } else if (type === "agent_diff") {
      return "Human/Model Accuracy Difference";
    } else if (type === "agent_sum") {
      return "Human/Model Accuracy Sum";
    } else {
      return "";
    }
  };

  return (
    <div className="p-6">
      <style>
        {hiddenClasses
          .map((cls) => `.${cls} { display: none !important; }`)
          .join("\n")}
      </style>

      {rows.length > 0 && (
        <div className="flex flex-col">
          {/* Filters */}
          <div className="text-2xl mb-2">Test Filters:</div>
          <div className="flex flex-wrap space-x-2 mb-4 ml-4">
            <button
              onClick={() => handleFilter("test_type", null)}
              className={`px-4 py-2 rounded ${
                !activeFilters.test_type
                  ? "bg-orange-800 text-white"
                  : "bg-gray-300 text-gray-700"
              }`}
            >
              All
            </button>
            {testTypes.map((type) => (
              <button
                key={type}
                onClick={() => handleFilter("test_type", type)}
                className={`px-4 py-2 rounded ${
                  activeFilters.test_type === type
                    ? "bg-orange-800 text-white"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Chart Filters */}
          <div className="text-lg mb-2">Chart Filters:</div>
          <div className="flex flex-wrap space-x-2 mb-4 ml-4">
            <button
              onClick={() => handleFilter("chart_type", null)}
              className={`px-4 py-2 rounded ${
                !activeFilters.chart_type
                  ? "bg-orange-800 text-white"
                  : "bg-gray-300 text-gray-700"
              }`}
            >
              All
            </button>
            {chartTypes.map((type) => (
              <button
                key={type}
                onClick={() => handleFilter("chart_type", type)}
                className={`px-4 py-2 rounded ${
                  activeFilters.chart_type === type
                    ? "bg-orange-800 text-white"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Task Filters */}
          <div className="text-lg mb-2">Task Filters:</div>
          <div className="flex flex-wrap space-x-2 mb-4 ml-4">
            <button
              onClick={() => handleFilter("task_category", null)}
              className={`px-4 py-2 rounded mb-2 ${
                !activeFilters.task_category
                  ? "bg-orange-800 text-white"
                  : "bg-gray-300 text-gray-700"
              }`}
            >
              All
            </button>
            {taskCategory.map((type) => (
              <button
                key={type}
                onClick={() => handleFilter("task_category", type)}
                className={`px-4 py-2 rounded mb-2 ${
                  activeFilters.task_category === type
                    ? "bg-orange-800 text-white"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Toggle Buttons for Hidden Classes */}
          <div className="mb-4 flex flex-col ">
            <div className="text-lg mb-2">Model Response Visibility:</div>
            <div className="ml-4">
              {[
                "Human",
                "GPT-4V",
                "google/matcha-chartqa",
                "google/pix2struct-chartqa-base",
                "liuhaotian/llava-v1.6-34b",
                "llava-hf/llava-1.5-13b-hf",
                "llava-hf/llava-1.5-7b-hf",
                "Salesforce/blip2-flan-t5-xxl",
                "Salesforce/blip2-flan-t5-xl",
              ].map((cls) => (
                <button
                  style={{
                    backgroundColor:
                      {
                        Human: "#2e693b",
                        "GPT-4V": "#c93739",
                        "google/matcha-chartqa": "#8b6db2",
                        "google/pix2struct-chartqa-base": "#ba94c4",
                        "liuhaotian/llava-v1.6-34b": "#BF9000",
                        "llava-hf/llava-1.5-13b-hf": "#f58518",
                        "llava-hf/llava-1.5-7b-hf": "#f9b574",
                        "Salesforce/blip2-flan-t5-xxl": "#4c78a8",
                        "Salesforce/blip2-flan-t5-xl": "#5ba3cf",
                      }[cls] + "30",
                  }}
                  key={cls}
                  onClick={() => toggleHiddenClass(cls.replace(/[/.]/g, "-"))}
                  className={`border-2 px-4 py-2 m-1 rounded ${
                    hiddenClasses.includes(cls.replace(/[/.]/g, "-"))
                      ? "border-red-600 "
                      : "bg-gray-100 hover:bg-gray-300 text-gray-700"
                  }`}
                >
                  {hiddenClasses.includes(cls.replace(/[/.]/g, "-"))
                    ? `Show ${cls}`
                    : `Hide ${cls}`}
                </button>
              ))}
            </div>
          </div>

          {/* Sorting */}
          <div className="flex flex-col">
            <div className="text-2xl mb-2">Sort Variable:</div>
            <div className="flex space-x-4 mb-4 ml-4">
              {["Human", "Model", "agent_diff", "agent_sum"].map((col) => (
                <button
                  key={col}
                  onClick={() => handleSort(col as keyof DataRow)}
                  className="px-4 py-2 bg-green-800 text-white rounded hover:bg-green-700"
                >
                  Sort by {renameSortingType(col)}{" "}
                  {sortColumn === col && (sortOrder === "asc" ? "↑" : "↓")}
                </button>
              ))}
            </div>
          </div>

          {/* Render Rows */}
          <div className="flex flex-wrap justify-around">
            {sortedRows.map((row, index) => (
              <div
                key={index}
                style={{ width: "700px" }}
                className="p-4 border rounded shadow-sm bg-white my-2"
              >
                <p className="text-lg font-semibold mb-2">{row.item_str}</p>
                <img
                  src={row.image_link}
                  alt="Item"
                  className="mb-4 w-full max-w-md border rounded"
                />
                <div className="responses">
                  {renderCombinedResponses(row.combined_responses)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChartSix;
