import { useState } from "react";

export default function Classes() {
  const [activeTab, setActiveTab] = useState("Yoga");

  const data = {
    Yoga: {
      title: "Why are your Yoga?",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Expedita deserunt officia tempore laudantium! Culpa, quos est repellendus officiis asperiores sed explicabo numquam unde dignissimos maxime aut illum ullam mollitia libero?",
      img: "/image/yoga.jpg",
    },
    Group: {
      title: "Why are your Group?",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Expedita deserunt officia tempore laudantium! Culpa, quos est repellendus officiis asperiores sed explicabo numquam unde dignissimos maxime aut illum ullam mollitia libero?",
      img: "/image/group.webp",
    },
    Solo: {
      title: "Why are your Solo?",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Expedita deserunt officia tempore laudantium! Culpa, quos est repellendus officiis asperiores sed explicabo numquam unde dignissimos maxime aut illum ullam mollitia libero?",
      img: "/image/solo.jpg",
    },
    Stretching: {
      title: "Why are your Stretching?",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Expedita deserunt officia tempore laudantium! Culpa, quos est repellendus officiis asperiores sed explicabo numquam unde dignissimos maxime aut illum ullam mollitia libero?",
      img: "/image/stret.webp",
    },
  };

  return (
    <section id="classes" className="py-16">
      <div className="container mx-auto text-center">
        <h2 className="text-blue-800 font-extrabold text-4xl">Our Classes</h2>
        <div className="flex flex-wrap flex-2 w-75 md:w-full mx-auto justify-evenly gap-8  md:gap-4 mt-8">
          {Object.keys(data).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`bg-blue-800 text-white px-6 py-3 rounded-lg font-bold text-2xl  md:text-lg active-tab ${
                activeTab === tab
                  ? "bg-orange-600 text-white"
                  : "bg-blue-800 text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-6 mt-10 items-center">
          <div className="text-left">
            <h3 className="text-gray-600 text-4xl md:text-3xl font-extrabold mb-3">{data[activeTab].title}</h3>
            <p className="text-gray-600 text-lg font-bold tracking-wider mb-5">{data[activeTab].desc}</p>
            <h3 class="text-gray-600 text-4xl md:text-3xl font-extrabold mb-3">When comes Group Your Time.</h3>
            <p class="text-gray-600 text-lg font-bold tracking-wider mb-5">Saturday - Sunday: 8:00am – 10:00am</p>
            <p class="text-gray-600 text-lg font-bold tracking-wider mb-5">Monday - Tuesday: <span class="inline-block px-20 md:px-0"> 10:00am</span> –12:00pm</p>
            <p class="text-gray-600 text-lg font-bold tracking-widest mb-5">Wednesday - Friday: <span class="inline-block px-20 md:px-0"> 3:00pm</span> – 6:00pm
            </p>
          </div>
          <div>
            <img
              src={data[activeTab].img}
              alt={activeTab}
              className="rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
