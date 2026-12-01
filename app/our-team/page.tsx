

import template from "@/app/data/template.json";
import TeamSection from '../components/tems/TeamSection'
import InnerPageBanner from '../components/InnerPageBanner'
import { Metadata } from "next";

const data = template.siteContent.team;

export const metadata: Metadata = {
  title: `${data.meta.blogTitle} | ${data.meta.siteName}`,
  description: data.meta.blogDescription,
  openGraph: {
    title: `${data.meta.blogTitle} | ${data.meta.siteName}`,
    description: data.meta.blogDescription,
  },
};

function OurTeam() {
  return (
    <div>
      <div>
         <InnerPageBanner data={data.teamHero} />
      </div>

      <div>
        <TeamSection data={data.teamSection} />
      </div>
    </div>
  )
}

export default OurTeam