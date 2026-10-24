import React from "react";

function Photography() {
  return (
    <div className="container px-4 py-6">
      <h2 className="mb-4 text-2xl">
        <div className="mb-2 tracking-wide text-gray-800">
          <span className="text-3xl text-red-800"> P</span>
          hotos
        </div>
        <div className="w-full h-1 bg-red-800 rounded-lg" />
      </h2>
      <div className="flex flex-wrap items-end justify-around w-full mt-6 space-y-4 md:space-x-6 md:px-6 md:px-16">
        <Image
          caption="My (old) room at dusk"
          alt={"A small room"}
          src={
            "https://arnavverma-blog.s3.ca-central-1.amazonaws.com/photos/niceshot1.jpg"
          }
          date={"06-Jul-2018"}
        />
        <Image
          caption="Kitsilano Beach to Downtown"
          alt={"Kitsilano Beach"}
          src={
            "https://arnavverma-blog.s3.ca-central-1.amazonaws.com/photos/hdr_beach.jpg"
          }
          date={"25-Feb-2018"}
        />
        <Image
          caption="First Day of Snow in Toronto, 2021"
          alt={"Kitsilano Beach"}
          src={
            "https://arnavverma-blog.s3.ca-central-1.amazonaws.com/photos/first_snow_21.jpg"
          }
         
          date={"28-Nov-2021"}
        />
      </div>
    </div>
  );
}

const Image: React.FC<{
  src: string;
  alt: string;
  caption: string;
  description?: string;
  date: string;
}> = (props) => {
  const onImgClick = () => {
    window.open(props.src, "_blank");
  };

  return (
    <figure className="w-auto h-full p-1 mx-auto bg-gray-600 rounded-lg md:mx-0 hover:bg-gray-400">
      <img
        onClick={onImgClick}
        className="max-w-lg bg-blue-300 cursor-pointer max-h-96"
        alt={props.alt}
        src={props.src}
      />
      <figcaption className="flex-col p-1 text-center text-white bg-black">
        <p>{props.caption}</p>
        <p className="text-xs text-gray-200">{props.date}</p>
        <p className="w-full text-sm text-wrap">{props.description}</p>
      </figcaption>
    </figure>
  );
};

export default Photography;
