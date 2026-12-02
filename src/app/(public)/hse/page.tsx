import { ShieldCheck, Leaf, Users, AlertTriangle, BookOpen } from "lucide-react";

export default function HSEPage() {
  const policies = [
    { title: "Health & Safety", icon: ShieldCheck, desc: "Zero harm policy. All operations guided by HSSE principles to protect personnel, community, and environment." },
    { title: "Environmental Protection", icon: Leaf, desc: "Strict adherence to waste management, spill prevention, and environmental impact assessments (EIA)." },
    { title: "Training & Development", icon: BookOpen, desc: "Minimum 4 hours training per person per week. Continuous professional development for all staff." },
    { title: "Emergency Response", icon: AlertTriangle, desc: "Coordinated action plans for saving life, caring for injured, and limiting asset damage." },
    { title: "Community Affairs", icon: Users, desc: "Cordial relationships with host communities. Local labor sourcing and conflict resolution protocols." },
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-neutral-dark mb-4">HSE & Quality Commitment</h1>
        <p className="text-gray-600 text-lg">
          Safety is KEY. We operate under an Integrated Management System aligned with ISO 9001, ISO 14001, and OHSAS 18001 standards.
        </p>
      </div>

      {/* Policy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {policies.map((policy, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <policy.icon className="text-primary" size={24} />
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">{policy.title}</h3>
            <p className="text-gray-600 text-sm">{policy.desc}</p>
          </div>
        ))}
      </div>

      {/* Quality Management Section */}
      <div className="bg-primary/5 rounded-2xl p-8 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-heading text-2xl font-bold mb-4">Quality Management System</h2>
            <p className="text-gray-600 mb-4">
              Our QMS addresses core business activities including system data analysis, trend monitoring, customer feedback loops, and continual improvement cycles (Plan-Do-Check-Act).
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                <span>Resource & Infrastructure Management</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                <span>Stakeholder Requirements Analysis</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                <span>Corrective & Preventative Actions</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                <span>Calibration & Non-conforming Product Control</span>
              </li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100">
            <h3 className="font-semibold text-center mb-4 text-primary">Certifications & Permits</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">NMDPRA Service Permit</span>
                <span className="text-xs bg-success/10 text-success px-2 py-1 rounded">Valid until Apr 2026</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">NUPRC Oil Industry Permit</span>
                <span className="text-xs bg-success/10 text-success px-2 py-1 rounded">Valid until Apr 2026</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">Tax Clearance Certificate</span>
                <span className="text-xs bg-success/10 text-success px-2 py-1 rounded">Valid until Dec 2025</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">NSITF Compliance</span>
                <span className="text-xs bg-success/10 text-success px-2 py-1 rounded">Paid Apr 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Safety Slogan */}
      <div className="text-center py-8">
        <p className="text-2xl font-heading font-bold text-primary italic">"Safety is KEY - Lock it in"</p>
        <p className="text-gray-500 mt-2 text-sm">Every employee has the responsibility to stop unsafe acts.</p>
      </div>
    </div>
  );
}