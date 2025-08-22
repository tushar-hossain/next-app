import NotFound from "@/app/not-found";
import React from "react";

const ServiceDetails = async ({ params }) => {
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

  const { id } = await params;

  const singleService = data.find((service) => service?._id === id);

  if (singleService) {
    return (
      <div>
        <h1>ServiceDetails</h1>
        <p>ID: {id}</p>
        <div>
          <p>name: {singleService?.service_details.name}</p>
          <p>description: {singleService?.service_details.description}</p>
          <p>price: {singleService?.service_details.price}</p>
        </div>
      </div>
    );
  } else {
    return <NotFound />;
  }
};

export default ServiceDetails;
