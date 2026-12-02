import { Target, Eye, Heart, Users, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-neutral-dark mb-4">About WESTTRON</h1>
        <p className="text-gray-600 text-lg">
          A wholly indigenous service provider in the Oil & Gas industry in Nigeria, driven by excellence and innovation.
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
            <Eye className="text-primary" size={24} />
          </div>
          <h2 className="font-heading text-2xl font-bold mb-4">Our Vision</h2>
          <p className="text-gray-600 leading-relaxed">
            To be recognized as the premier indigenous oil and gas service provider driven by excellence and innovation.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
            <Target className="text-accent" size={24} />
          </div>
          <h2 className="font-heading text-2xl font-bold mb-4">Our Mission</h2>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-accent mt-1">•</span>
              <span>To create value for our partners through excellence and innovation</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-1">•</span>
              <span>To be responsible partners with respect to safety and environmental impact</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-1">•</span>
              <span>To run the company on a sustainable financial basis of profitable growth</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-1">•</span>
              <span>To recruit, retain and reward a high-performance workforce</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Core Values */}
      <div className="bg-primary/5 rounded-2xl p-8">
        <h2 className="font-heading text-2xl font-bold text-center mb-8">Core Values</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {["Excellence", "Professionalism", "Innovation", "CSR", "Faith in God", "Integrity", "Teamwork"].map((value) => (
            <div key={value} className="bg-white p-4 rounded-xl text-center shadow-sm border border-gray-100">
              <Heart className="mx-auto text-primary mb-2" size={20} />
              <span className="text-sm font-medium text-neutral-dark">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Strategy & Strengths */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="font-heading text-2xl font-bold mb-6 flex items-center gap-2">
            <ShieldCheck className="text-primary" size={24} /> Our Strategy
          </h2>
          <ul className="space-y-4">
            {[
              "Strengthen client base by ensuring excellence and innovation in service delivery",
              "Enhance capability using the 'build-borrow-buy' growth pathway",
              "Create and sustain strategic relationships for superior delivery",
              "Recruit, retain and reward high-performance employees",
              "Conduct business affairs in a transparent, professional and responsible manner",
              "Practice socially responsible investment impacting host communities positively",
              "Operate without harm to people and the environment"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-600">
                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-2xl font-bold mb-6 flex items-center gap-2">
            <Users className="text-primary" size={24} /> Key Strengths
          </h2>
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl border border-gray-100">
              <h3 className="font-semibold text-neutral-dark mb-1">Indigenous Company Status</h3>
              <p className="text-sm text-gray-600">Wholly owned Nigerian company with strong government initiatives support.</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100">
              <h3 className="font-semibold text-neutral-dark mb-1">Niger Delta Representation</h3>
              <p className="text-sm text-gray-600">Founders from the Niger Delta region with unrivalled influence and local knowledge.</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100">
              <h3 className="font-semibold text-neutral-dark mb-1">Strategic Relationships</h3>
              <p className="text-sm text-gray-600">Strong ties with Government, IOCs, Oil bearing communities, and OEMs.</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100">
              <h3 className="font-semibold text-neutral-dark mb-1">Financial Stability</h3>
              <p className="text-sm text-gray-600">Solid financial base with remarkable reputation among financial institutions.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Local Content Commitment */}
      <div className="bg-neutral-dark text-white rounded-2xl p-8 md:p-12">
        <h2 className="font-heading text-2xl font-bold mb-6">Local Content Commitment</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <p className="text-gray-300">
              As a wholly indigenous company, WESTTRON is committed to the Nigerian Local Content Policy.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-gray-300">95% of project materials sourced locally in Nigeria</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-gray-300">100% Nigerian personnel on all projects</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-gray-300">Training programs for young Nigerian engineers</span>
              </li>
            </ul>
          </div>
          <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
            <h3 className="font-semibold mb-4 text-lg">Our Goal</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              To harness and improve the technological development of our local manpower, create jobs and contractual opportunities that enhance technical expertise in local firms, and provide a platform for them to compete in oil and gas facility opportunities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}