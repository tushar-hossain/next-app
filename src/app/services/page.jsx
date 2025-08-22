import Link from "next/link";
import React from "react";

export const metadata = {
  title: "Services page",
  description: "about our details",
};

const Services = () => {
  const data = [
    {
      _id: "1",
      service_image: "/dora.jpg",
      service_details: {
        name: "Web Design",
        description:
          "Professional web design services for businesses and startups.",
        price: 500,
      },
    },
    {
      _id: "2",
      service_image: "/dora.jpg",
      service_details: {
        name: "SEO Optimization",
        description: "Improve your search engine rankings and website traffic.",
        price: 300,
      },
    },
    {
      _id: "3",
      service_image: "/dora.jpg",
      service_details: {
        name: "Social Media Marketing",
        description: "Engage your audience through social media platforms.",
        price: 400,
      },
    },
  ];

  return (
    <div>
      <h1>Services</h1>
      <div className="flex gap-3">
        {data.map((service) => {
          return (
            <div key={service._id}>
              <Link href={`/services/${service._id}`}>
                <img className="w-20" src={service.service_image} alt="" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Services;
