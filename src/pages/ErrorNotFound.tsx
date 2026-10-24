
function ErrorNotFound() {
  return (
    <div className="flex flex-col bg-gray-600 md:h-screen">
      <div className="h-full mx-auto mt-32 text-center ">
        <h2 className="text-6xl text-gray-200">Error</h2>
        <h3 className="text-5xl text-gray-400">Page Not Found</h3>
      </div>
    </div>
  );
}

export default ErrorNotFound;
