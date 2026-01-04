// import { Button } from "@nextui-org/button";
import { Button } from "@nextui-org/react";
import { Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const WorkExperience = () => {
  const works = [
    {
      title: "National Skill Academie",
      type: "Website",
      link: "https://www.nationalskillacademie.org/",
      logo: "/assests/logos/nsa.png",
      context:
        "I developed and deployed the National Skill Academie website, a skill-based learning platform offering practical courses and career-oriented programs. The website is optimized for performance, search visibility, and scalability. Fully built and uploaded by me, absiddique-dev.",
    },
    {
      title: "Intern Lakshya",
      type: "Website",
      link: "https://www.internlakshya.in/",
      logo: "/assests/logos/intern.png",
      context:
        "I built and deployed the Intern Lakshya platform to connect students with internships, real-world project exposure, and employers. The platform strengthens career readiness through structured listings and resources. Fully developed and uploaded by me, absiddique-dev.",
    },
    {
      title: "NextGen Enterprise",
      type: "Website",
      link: "https://nexgenenterprise.in/",
      logo: "/assests/logos/nexgen.png",
      context:
        "I developed NextGen Enterprise, a complete enterprise web application with an admin panel for staff management, invoicing, and billing workflows. The system is secure, scalable, and performance-optimized. Built and deployed by me, absiddique-dev.",
    },
    {
      title: "Arshad & Associates",
      type: "Website",
      link: "https://www.arshadandassociates.com",
      logo: "/assests/logos/arshad.png",
      context:
        "I developed a professional website for Arshad & Associates featuring secure client portals, financial tools, and resource libraries to improve client engagement and service delivery. Fully developed and uploaded by me, absiddique-dev.",
    },
    {
      title: "Power Struct",
      type: "Website",
      link: "https://powerstruct.in/",
      logo: "/assests/logos/powerstruct.png",
      context:
        "I designed and developed the Power Struct corporate website with a responsive, SEO-friendly layout that enhances brand visibility and delivers consistent performance across devices. Built and deployed by me, absiddique-dev.",
    },
    {
      title: "Bhaijaan Travel Agency",
      type: "Website",
      link: "https://www.bhaijaantravelagency.com/",
      logo: "/assests/logos/bta.jpeg",
      context:
        "I built and deployed the Bhaijaan Travel Agency website with a dynamic admin panel allowing real-time management of travel packages, galleries, and contact information. Developed by me, absiddique-dev.",
    },
    {
      title: "Academie App",
      type: "School Management App",
      link: "",
      logo: "/assests/logos/academia.png",
      context:
        "I developed the Academie native application using React, Node.js, Next.js, Tailwind CSS, and MySQL to support scalable educational management workflows. Fully developed and uploaded by me, absiddique-dev.",
    },
    {
      title: "Recharge Up",
      type: "Recharge Commission App",
      link: "https://play.google.com/store/apps/details?id=imdos.rechup&hl=en_IN",
      logo: "/assests/logos/recharge-up.png",
      context:
        "I am the developer of the Recharge Up mobile application, built using React Native with a custom backend for recharge services, commission tracking, and user management. Deployed on the Google Play Store by me, absiddique-dev.",
    },
    {
      title: "School Academie",
      type: "School Management System",
      link: "",
      logo: "/assests/logos/school-academia-logo.jpeg",
      context:
        "I developed School Academie, a complete school management system covering student records, staff management, academics, and reporting with scalable architecture. Fully developed and deployed by me, absiddique-dev.",
    },
    {
      title: "Graduate Farmer",
      type: "Website",
      link: "https://graduatefarmers.com/",
      logo: "https://graduatefarmers.com/assets/logo/logo.png",
      context:
        "I developed the Graduate Farmer e-commerce website with a dynamic admin panel enabling real-time product and content updates. The platform is SEO-optimized and performance-driven. Built and deployed by me, absiddique-dev.",
    },
    {
      title: "SA Accounting",
      type: "Website",
      link: "https://www.easeurtax.com/",
      logo: "/assests/logos/sa-accounting.png",
      context:
        "I developed the SA Accounting website featuring secure client access, tax-related tools, and resource libraries to enhance service delivery and client engagement. Fully developed and uploaded by me, absiddique-dev.",
    },
    {
      title: "Ribub",
      type: "App",
      link: "",
      logo: "/assests/logos/ribub-logo.png",
      context:
        "I developed Ribub, an online education platform offering interactive courses, live tutoring, and personalized learning paths with scalable and performance-optimized architecture. Fully built by me, absiddique-dev.",
    },
    {
      title: "Career Study Admin",
      type: "Website",
      link: "https://panel.careerstudy.in/admin",
      logo: "https://www.careerstudy.in/assets/logo/black-logo.png",
      context:
        "I built the Career Study admin dashboard to manage courses, users, and analytics with secure role-based access and optimized workflows. Developed and deployed by me, absiddique-dev.",
    },
    {
      title: "Career Study Web",
      type: "Website",
      link: "https://careerstudy.in",
      logo: "https://www.careerstudy.in/assets/logo/black-logo.png",
      context:
        "I developed the Career Study public website with responsive design and SEO-optimized content, seamlessly integrated with the admin system. Built and deployed by me, absiddique-dev.",
    },
    {
      title: "Optimus Tea",
      type: "Website",
      link: "https://optimustea.com",
      logo: "https://optimustea.com/assets/logo/Source/Optimus_tea_Logo-01.png",
      context:
        "I developed the Optimus Tea e-commerce website with secure payment integration, inventory management, and optimized checkout flows to drive online sales growth. Fully deployed by me, absiddique-dev.",
    },
    {
      title: "Assam Job Portal",
      type: "Website",
      link: "https://assamjobportal.com",
      logo: "",
      context:
        "I developed the Assam Job Portal featuring real-time job listings, application tracking, and employer-candidate matching to connect recruiters and job seekers effectively. Built and deployed by me, absiddique-dev.",
    },
    {
      title: "Assam Tet",
      type: "Website",
      link: "https://assamtet.com",
      logo: "/assests/logos/assam-tet.png",
      context:
        "I built and deployed the Assam Tet e-learning platform offering mock tests, video lessons, and performance analytics for Teacher Eligibility Test preparation. Fully developed by me, absiddique-dev.",
    },
  ];

  return (
    <div
      className="w-full flex flex-col justify-center relative py-11"
      id="works"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-[25px] lg:text-[40px] py-11">Previous Works</h2>
        <Button variant="flat" radius="full">
          More
        </Button>
      </div>
      <div className="work-details grid grid-cols-1 md:grid-cols-2 gap-5 z-10">
        {works.map((item, index) => {
          return (
            <div
              key={index}
              className="w-full space-y-5 border min-h-[240px] h-full bg-[#1b0c2ba5] p-5 border-teal-100 rounded-xl"
            >
              <div className="flex justify-between">
                <div className="flex flex-col">
                  <h3 className="text-[20px]">{item?.title}</h3>
                  <a
                    className="text-[12px] flex gap-x-1"
                    href={item?.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.link}
                    {item.link !== "" ? (
                      <Globe size={15} />
                    ) : (
                      "Mobile Application"
                    )}
                  </a>
                </div>
                {item?.logo !== "" ? (
                  <img
                    src={item.logo}
                    className="w-[50px] h-[50px] aspect-square object-contain rounded-lg"
                  />
                ) : (
                  <div className="w-[50px] h-[50px] aspect-square object-contain rounded-lg text-sm bg-zinc-300 text-black flex justify-center items-center">
                    {item.title
                      .split(" ")
                      .map((word) => word[0])
                      .join("")}
                  </div>
                )}
              </div>
              <hr className=" opacity-20" />
              <p className="text-[12px] h-16">{item?.context}</p>
              <div className="flex justify-between">
                <span>{item.type}</span>
                <Link
                  href={item?.link}
                  className="px-2 py-1 text-sm rounded-full bg-sky-500 size-sm"
                >
                  Explore
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 left-1/2 transform -translate-x-1/2 lg:w-[600px] lg:h-[500px] md:w-[300px] md:h-[300px] rounded-full bg-gradient-radial from-[#442c62] via-[#27104cc6] to-[#230e3ed3] shadow-2xl filter blur-2xl"></div>
    </div>
  );
};

export default WorkExperience;
