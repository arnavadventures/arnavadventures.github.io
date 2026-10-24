import React from "react";

type Entry = {
  text: string;
  img?: string;
  images?: string[];
};

type Day = {
  day: string;
  entries: Entry[];
};

const tripData: Day[] = [
  {
    day: "Day 1 - Aug. 15 - Tokyo",
    entries: [
      {
        text: "We land and try out the vending machines before our train from Tokyo. Melon bun was amazing!",
        img: "/japan_blog/1-1.jpeg",
      },
      {
        text: "We arrived in Tokyo and were instantly met with heat and humidity. Saw the Tokyo Skytree in the distance!",
        img: "/japan_blog/1-2.jpeg",
      },
      {
        text: "Before going to our hotel we visit the Sensō-ji shrine in Taito city",
        img: "/japan_blog/1-3.jpeg",
      },
      {
        text: "I bought some nice shoes made from old Kimonos at TOKYO KIMONO SHOES!",
        img: "/japan_blog/1-4.jpeg",
      },
      {
        text: "Got to make some okonomiyaki at Warabenosato Asakusa!",
        img: "/japan_blog/1-5.jpeg",
      },
      {
        text: "We started exploring the neighborhood in Taito",
        img: "/japan_blog/1-6.jpeg",
      },
      {
        text: "Taking a walk across the Sakurabashi Bridge to the SkyTree! Got some of the best ice cream I've had at Mayonaka Farm afterwards!",
        images: [
          "/japan_blog/1-7-1.jpeg",
          "/japan_blog/1-7-2.jpeg",
          "/japan_blog/1-7-3.jpeg",
        ],
      },
    ],
  },
  {
    day: "Day 2 - Aug. 16 - Tokyo",
    entries: [
      {
        text: "Woke up early to get $6 breakfast!",
        img: "/japan_blog/2-1.jpeg",
      },
      {
        text: "Excited to leave our room which was a bit small...",
        img: "/japan_blog/2-2.jpeg",
      },
      {
        text: "The Tokyo National Museum was amazing — we could have easily spent the whole day there",
        images: [
          "/japan_blog/2-3-1.jpeg",
          "/japan_blog/2-3-2.jpeg",
          "/japan_blog/2-3-3.jpeg",
          "/japan_blog/2-3-4.jpeg",
        ],
      },
      {
        text: "I bought a mini tea kettle and the last mini server rack at a gacha shop.",
        images: [
          "/japan_blog/2-4-1.jpeg",
          "/japan_blog/2-4-2.jpeg",
          "/japan_blog/2-4-3.jpeg",
          "/japan_blog/2-4-4.jpeg",
        ],
      },
      {
        text: "Bought a new pair of pants in Ginza",
        img: "/japan_blog/2-5.jpeg",
      },
      {
        text: "...and had some amazing chicken-based ramen at Ginza Kagari Soba",
        img: "/japan_blog/2-6.jpeg",
      },
    ],
  },
  {
    day: "Day 3 - Aug. 17 - Fuji",
    entries: [
      {
        text: "Saying goodbye to our spacious room in ONE Tokyo",
        img: "/japan_blog/3-1.jpeg",
      },
      {
        text: "Taking the Shinkansen train to Fuji!",
        img: "/japan_blog/3-2.jpeg",
      },
      {
        text: "We could even see view of Mount Fuji from our hotel window",
        img: "/japan_blog/3-3.jpeg",
      },
      {
        text: "Had some amazing rice at Kitchen Taka",
        img: "/japan_blog/3-4.jpeg",
      },
      {
        text: "Got to look at some beautiful views while biking to Fujisan Hongu Sengen Taisha Shrine",
        images: [
          "/japan_blog/3-5-1.jpeg",
          "/japan_blog/3-5-3.jpeg",
          "/japan_blog/3-5-2.jpeg",
          "/japan_blog/3-5-4.jpeg",
          "/japan_blog/3-7.jpeg",
        ],
      },
      {
        text: "Had some of the best izakaya of my life at Comaru, a relatively hidden restaurant in Fuji",
        img: "/japan_blog/3-8.jpeg",
      },
    ],
  },
  {
    day: "Day 4 - Aug. 18 - Nagoya",
    entries: [
      {
        text: "Saying goodbye to our amazing view of Mt. Fuji in Hotel Nishimura",
        images: [
          "/japan_blog/4-1-1.jpeg",
          "/japan_blog/4-1-2.jpeg",
          "/japan_blog/4-1-3.jpeg",
        ],
      },
      {
        text: "Taking the Shinkansen once again... this time to Nagoya!",
        img: "/japan_blog/4-2.jpeg",
      },
      {
        text: "Nagoya is known form Hitsumabushi so we tried some at Maruya Honten!",
        img: "/japan_blog/4-3.jpeg",
      },
      {
        text: "We visited the SCMaglev and Railway Park. The old and new train displays were amazing!",
        images: [
          "/japan_blog/4-4-1.jpeg",
          "/japan_blog/4-4-2.jpeg",
          "/japan_blog/4-4-3.jpeg",
          "/japan_blog/4-4-4.jpeg",
        ],
      },
      {
        text: "We had some delicious miso katsu (miso pork cutlet), another signature dish in Nagoya, at Ramuchii!",
        img: "/japan_blog/4-5.jpeg",
      },
      {
        text: "We then walked by the Nishiki Bridge on our way to our hotel at Sotetsu Fresa Inn!",
        img: "/japan_blog/4-6.jpeg",
      },
    ],
  },
  {
    day: "Day 5 - Aug. 19 - Nagoya + Kyoto",
    entries: [
      {
        text: "Visting the Toyota Museum in Nagoya! Amazing to see the supply chain machinery. ",
        images: [
          "/japan_blog/aug19/1-1.jpeg",
          "/japan_blog/aug19/1-2.jpeg",
          "/japan_blog/aug19/1-3.jpeg",
          "/japan_blog/aug19/1-4.jpeg",
          "/japan_blog/aug19/1-5.jpeg",
        ],
      },
      {
        text: "Visting the Toyota Museum in Nagoya!",
        images: ["/japan_blog/aug19/2-1.jpeg"],
      },
      {
        text: "Amazing cold Soba at ",
        images: ["/japan_blog/aug19/3.jpeg"],
      },
      {
        text: "Visting the ",
        images: ["/japan_blog/aug19/4.jpeg"],
      },
    ],
  },
  {
    day: "Day 6 - Aug. 20 - Kyoto + Inari",
    entries: [
      {
        text: "",
        images: [
          "/japan_blog/aug20/1-1.jpeg",
          "/japan_blog/aug20/1-2.jpeg",
          "/japan_blog/aug20/1-3.jpeg",
          "/japan_blog/aug20/1-4.jpeg",
          "/japan_blog/aug20/1-5.jpeg",
          "/japan_blog/aug20/1-6.jpeg",
          "/japan_blog/aug20/1-7.jpeg",
          "/japan_blog/aug20/1-8.jpeg",
        ],
      },
      {
        text: "",
        images: [
          "/japan_blog/aug20/2-1.jpeg",
          "/japan_blog/aug20/2-2.jpeg",
          "/japan_blog/aug20/2-3.jpeg",
          "/japan_blog/aug20/2-4.jpeg",
          "/japan_blog/aug20/2-5.jpeg",
        ],
      },
      {
        text: "",
        images: ["/japan_blog/aug20/3-1.jpeg"],
      },
      {
        text: "",
        images: ["/japan_blog/aug20/4-1.jpeg"],
      },
      {
        text: "",
        images: ["/japan_blog/aug20/5-1.jpeg"],
      },
      {
        text: "",
        images: ["/japan_blog/aug20/6-1.jpeg"],
      },
      {
        text: "",
        images: ["/japan_blog/aug20/7-1.jpeg"],
      },
      {
        text: "",
        images: ["/japan_blog/aug20/8-1.jpeg", "/japan_blog/aug20/8-2.jpeg"],
      },
    ],
  },
  {
    day: "Day 7 - Aug. 21 - Kyoto",
    entries: [
      {
        text: "",
        images: [
          "/japan_blog/aug21/1-1.jpeg",
          "/japan_blog/aug21/1-2.jpeg",
          "/japan_blog/aug21/1-3.jpeg",
          "/japan_blog/aug21/1-4.jpeg",
          "/japan_blog/aug21/1-5.jpeg",
        ],
      },
      {
        text: "",
        images: [
          "/japan_blog/aug21/2-1.jpeg",
          "/japan_blog/aug21/2-2.jpeg",
          "/japan_blog/aug21/2-3.jpeg",
          "/japan_blog/aug21/2-4.jpeg",
        ],
      },
      {
        text: "",
        images: [
          "/japan_blog/aug21/3 - 1.jpeg",
          "/japan_blog/aug21/3 - 2.jpeg",
          "/japan_blog/aug21/3 - 3.jpeg",
          "/japan_blog/aug21/3 - 4.jpeg",
        ],
      },
      {
        text: "",
        images: [
          "/japan_blog/aug21/4 - 1.jpeg",
        ],
      },
      {
        text: "",
        images: [
          "/japan_blog/aug21/5 - 1.jpeg",
        ],
      },
      {
        text: "",
        images: [
          "/japan_blog/aug21/5 - 1.jpeg",
          "/japan_blog/aug21/5 - 2.jpeg",
          "/japan_blog/aug21/5 - 3.jpeg",
          "/japan_blog/aug21/5 - 4.jpeg",
          "/japan_blog/aug21/5 - 5.jpeg",
          "/japan_blog/aug21/5 - 6.jpeg",
        ],
      },
    ],
  },
  {
    day: "(Please hold...) Day 8 - Aug. 22 - Uji + Nara ",
    entries: [],
  },
  {
    day: "(Please hold...) Day 8 - Aug. 23 - Osaka",
    entries: [],
  },
];

const JapanTrip: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = React.useState<number>(
    tripData.length - 1
  );
  const selectedDay = tripData[selectedIdx];

  return (
    <div className="container flex flex-col mx-12 my-6 space-y-6">
      <h1 className="text-2xl font-semibold">
        Arnav Adventures: Japan Trip 2025
      </h1>

      {/* Day buttons */}
      <div className="flex flex-wrap gap-2">
        {tripData.map((d, i) => {
          const isActive = i === selectedIdx;
          return (
            <button
              key={d.day}
              onClick={() => setSelectedIdx(i)}
              aria-pressed={isActive}
              className={`px-4 py-2 rounded-full border transition
                ${
                  isActive
                    ? "bg-gray-900 text-white border-gray-900"
                    : "bg-white text-gray-900 border-gray-300 hover:bg-gray-100"
                }`}
            >
              {d.day}
            </button>
          );
        })}
      </div>

      {/* Only render the selected day's content -> images only load when selected */}
      <section key={selectedDay.day}>
        <h2 className="text-xl font-medium mb-3">{selectedDay.day}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedDay.entries.map((entry, i) => {
            const images = entry.images ?? (entry.img ? [entry.img] : []);
            const hasMultiple = images.length > 1;

            return (
              <article
                key={`${selectedDay.day}-${i}`}
                className={`bg-gray-100 rounded-lg p-4 ${
                  hasMultiple ? "md:col-span-2" : ""
                }`}
              >
                <p className="mb-3">{entry.text}</p>

                {hasMultiple ? (
                  <div className="flex flex-row space-x-4 space-y-4 flex-wrap">
                    {images.map((src, idx) => (
                      <a
                        key={idx}
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <Img src={src} alt={`${entry.text} (${idx + 1})`} />
                      </a>
                    ))}
                  </div>
                ) : images[0] ? (
                  <div className="mx-auto text-center flex justify-center">
                    <a
                      href={images[0]}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Img src={images[0]} alt={entry.text} />
                    </a>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

const Img = (
  props: React.DetailedHTMLProps<
    React.ImgHTMLAttributes<HTMLImageElement>,
    HTMLImageElement
  >
) => {
  return (
    <img
      className="rounded-lg max-h-64 w-auto object-cover"
      loading="lazy"
      {...props}
    />
  );
};

export default JapanTrip;
