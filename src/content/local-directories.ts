// These are public, editorial listings only. They never participate in lead routing.
export type LocalDirectory = {
  title: string;
  description: string;
  heading: string;
  intro: string;
  county: { label: string; url: string; note: string };
  companies: { name: string; area: string; services: string; phone: string; url: string }[];
};

const directories = new Map<string, LocalDirectory>([
  ["tn/memphis", {
    title: "Septic Tank Pumping in Memphis, TN | Compare Local Companies",
    heading: "Septic tank pumping in Memphis, TN",
    description: "Compare Memphis-area septic pumping companies, call them directly and estimate pumping costs by tank size. Find Shelby County permit information.",
    intro: "Call a Memphis-area pumper directly or get a cost estimate before you ask for quotes. No contact details needed to compare.",
    county: {
      label: "Shelby County septic permits",
      url: "https://www.shelbytnhealth.com/182/Septic-Tank-Permitting-Process",
      note: "For a Shelby County address, ask the county’s Water Quality Branch to confirm the contractor’s permit for waste removal. If your property is across the state line, check with your own county.",
    },
    companies: [
      {
        name: "Mid South Septic",
        area: "Memphis and Arlington, TN",
        services: "Residential pumping and system checks. Part of Wind River Environmental.",
        phone: "(901) 446-4250",
        url: "https://www.wrenvironmental.com/mid-south/residential/septic-pumping/",
      },
      {
        name: "All in One Services & Waste",
        area: "Shelby County, TN and northern Mississippi",
        services: "Residential and commercial pumping. Ask about emergency service and travel charges from Horn Lake.",
        phone: "(901) 239-2851",
        url: "https://www.allinoneservicesllc.net/septic-pumping",
      },
    ],
  }],
  ["tx/san-antonio", {
    title: "Septic Service in San Antonio, TX | Find Local Pumpers",
    heading: "Septic service in San Antonio, TX",
    description: "Call San Antonio septic pumping companies directly, compare services, estimate pumping costs by tank size and check Bexar County permit information.",
    intro: "Compare San Antonio pumpers and call directly. If you need a pump receipt for a permit renewal, ask about it before you book.",
    county: {
      label: "Bexar County permit status and renewals",
      url: "https://www.bexar.org/3218/On-Site-Sewage-Facilities",
      note: "Bexar County asks for a pumping receipt when renewing a standard system permit. Aerobic systems follow a different process. Check the county guidance for your system and address.",
    },
    companies: [
      {
        name: "Cisco Septic Service",
        area: "Bexar, Comal and surrounding counties",
        services: "Residential and commercial pumping. Ask for an itemized price for your tank size and access.",
        phone: "(210) 598-9090",
        url: "https://www.ciscoseptic.com/",
      },
      {
        name: "Superior Plus Septic Service",
        area: "San Antonio, Helotes, Schertz and nearby cities",
        services: "Pumping, inspections, lids and risers. Weekend rates may apply.",
        phone: "(210) 695-5551",
        url: "https://superiorplussepticservice.com/contact-us",
      },
    ],
  }],
]);

export function directoryFor(slug: string) {
  return directories.get(slug);
}
