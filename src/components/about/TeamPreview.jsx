import React, { useState } from 'react';
import { motion } from 'framer-motion';
import anupImage from '../../images/about us images/CA ANUP SHRIVASTAVA.jpeg';
import vinamraImage from '../../images/about us images/CA VINARMA SHRIVASTAVA.jpeg';
import architImage from '../../images/about us images/CA ARCHIT SAXENA.jpeg';
import anujImage from '../../images/about us images/CA ANUJ JAIN.jpeg';
import sakshiImage from '../../images/about us images/CA SAKSHI AGRAWAL.jpeg';
import dhavalImage from '../../images/about us images/CA DHAVAL CHABHADIYA.jpeg';
import { FaLinkedin } from 'react-icons/fa';

const TeamPreview = () => {
  const [activeCard, setActiveCard] = useState(null);

  const teamMembers = [
    {
      id: 1,
      name: "CA Anup Shrivastava",
      role: "Founding Partner",
      qualifications: ["B.Sc.", "FCA", "DISA (ICA)", "CISA (USA)", "FAFD", "CCAB", "Social Auditor"],
      location: "Bhopal (M.P.)",
      experience: "33+ years of experience in Information Systems Audit, Forensic Audit, and Banking Audit",
      image: anupImage,
      linkedin: "https://www.linkedin.com/in/anup-shrivastava-614801173?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      briefProfile: [
        "Founded the firm in 1993 and built one of Central India's most credential-rich audit practices.",
        "Holds the CISA certification from ISACA, USA - a globally recognized credential for IT systems, controls, and processes evaluation.",
        "FAFD-certified (Forensic Accounting and Fraud Detection) with deep experience in investigating financial fraud and tracing misappropriate funds."
      ]
    },
    {
      id: 3,
      name: "CA Sakshi Agrawal",
      role: "Partner",
      qualifications: ["B.Com", "FCA", "CCAB"],
      location: "Bhopal (M.P.)",
      experience: "Expert in Income Tax Advisory, GST Compliance, and Corporate Law",
      image: sakshiImage,
      linkedin: "https://www.linkedin.com/company/a-v-m-s-associates/",
      briefProfile: [
        "Expert in Companies Act, 2013 compliance including Form AOC-4 and Form MGT-7",
        "Full GST compliance cycle under CGST Act, 2017: registration, monthly returns (GSTR-1, GSTR-3B), annual returns",
        "Handles GSTR-9, GSTR-9C reconciliation, ITC reconciliation against GSTR-2B, and e-invoicing compliance"
      ]
    },
    {
      id: 4,
      name: "CA Archit Saxena",
      role: "Partner",
      qualifications: ["B.Com", "ACA", "AICA Level-1"],
      location: "Bhopal (M.P.)",
      experience: "Expert in due diligence, corporate restructuring, and M&A advisory",
      image: architImage,
      linkedin: "https://www.linkedin.com/in/ca-archit-saxena-430814282",
      briefProfile: [
        "Expertise in preparation of CMA data, projected financial statements, and detailed project reports to facilitate bank funding and strengthen financial planning.",
        "Providing professional assistance in company formation, ROC filings, annual compliance, and all matters related to MCA regulations.",
        "Comprehensive professional support under Direct and Indirect Taxes Laws and Regulations, including Income Tax, GST, TDS, and other allied tax compliances.",
        "Advisory and compliance support in Corporate Laws, Audit, and Regulatory Matters to facilitate business growth and ensure statutory compliance."
      ]
    },
    {
      id: 5,
      name: "CA Anuj Jain",
      role: "Partner",
      qualifications: ["B.Com", "FCA", "DISA (ICA)", "AICA Level-1"],
      location: "Bhopal (M.P.)",
      experience: "Specialist in Tax Planning, Compliance, and Financial Advisory Services",
      image: anujImage,
      linkedin: "https://www.linkedin.com/in/ca-anuj-jain-182591225",
      briefProfile: [
        "He leads key audit, taxation, and advisory engagements at AVMS & Associates. His audit practice covers statutory audits, bank and concurrent audits, stock and receivable audits, internal audits, and IT system reviews for public sector banks, cooperative institutions, and corporate entities.",
        "A core area of his practice is GST compliance and litigation, where he represents clients before tax authorities and handles departmental notices, assessments, rectifications, and appellate proceedings.",
        "He also works closely with startups and growing businesses, providing startup advisory and consultancy, income tax planning, financial structuring, and Detailed Project Reports (DPRs).",
        "Focused on practical, compliance-driven execution, he integrates technology and automation into audit and tax workflows to deliver clear, reliable outcomes for clients."
      ]
    },
    {
      id: 6,
      name: "CA Vinamra Shrivastava",
      role: "Partner",
      qualifications: ["B.Com", "FCA", "AICA Level-1"],
      location: "Bhopal (M.P.)",
      experience: "Focused on Audit Services, Corporate Compliance, and Business Advisory",
      image: vinamraImage,
      linkedin: "https://www.linkedin.com/in/ca-vinamra-shrivastava-422ab6165",
      briefProfile: [
        "CA Vinamra Shrivastava is a Chartered Accountant with over 5 years of experience in audit, assurance, taxation and financial advisory.",
        "As a Partner at A V M S & Associates, he leads audit assignments and provides strategic taxation and regulatory advisory.",
        "His areas of expertise include statutory and internal audits, bank audits, GST and Income Tax matters, financial due diligence and risk assessment.",
        "He adopts a practical, solution-oriented approach and is committed to professional integrity, quality service and lasting client relationships."
      ]
    }
    ,{
      id: 7,
      name: "CA Dhaval Chabhadiya",
      role: "Partner",
      qualifications: ["B.Com", "M.Com", "ACA", "FAFD"],
      location: "Rajkot (Gujrat)",
      experience: "Statutory, tax, internal and bank concurrent audit, project finance and UAE VAT",
      image: dhavalImage,
      linkedin: "https://www.linkedin.com/in/ca-dhaval-chabhadiya-096213138/",
      briefProfile: [
        "Provides Statutory, Tax, Internal, and Bank Concurrent Audit services, including financial statement reviews, audit documentation, risk assessment, and regulatory compliance.",
        "Assists clients with income tax and GST notices, assessment proceedings, scrutiny matters, and representation before relevant tax authorities, subject to applicable authorization.",
        "Offers project finance consultancy, including CMA Data, financial projections and bank loan documentation.",
        "UAE VAT return preparation, review, and filing, bookkeeping and accounting operations supported by professional expertise in audit."
      ]
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-100">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#1B6575' }}>
            Meet Our Team
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#3FAFBF' }}>
            Talented professionals dedicated to your success
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              // onHoverStart={() => setActiveCard(member.id)}
              // onHoverEnd={() => setActiveCard(null)}
              className="relative h-[480px] md:h-[500px]"
              style={{ perspective: '1800px' }}
            >
              <motion.div
                className="relative w-full h-full rounded-3xl"
                animate={{ rotateY: activeCard === member.id ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 115, damping: 18, mass: 0.8 }}
                style={{ transformStyle: 'preserve-3d' }}
                onHoverStart={() => setActiveCard(member.id)}
                onHoverEnd={() => setActiveCard(null)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setActiveCard(activeCard === member.id ? null : member.id);
                  }
                }}
                aria-label={`Flip card for ${member.name}`}
              >
                {/* Front */}
                <div
                  className="absolute inset-0 rounded-3xl overflow-hidden border border-white/70 bg-gradient-to-br from-white via-slate-50 to-sky-50 shadow-[0_20px_50px_rgba(2,62,96,0.16)]"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#1B6575] via-[#3FAFBF] to-[#3FAFBF]" />
                  <div className="p-6 h-full flex flex-col items-center justify-center text-center">
                    {member.linkedin && member.linkedin !== "#" && (
  <a
    href={member.linkedin}
    target="_blank"
    rel="noopener noreferrer"
    className="absolute top-4 right-4 z-10 bg-white p-2 rounded-full shadow-md hover:scale-110 transition-all duration-300"
  >
    <FaLinkedin className="text-[#0077B5] text-lg" />
  </a>
)}
                    <div className="h-1/2 aspect-square rounded-2xl overflow-hidden border-[3px] shadow-xl mb-4" style={{ borderColor: '#1B6575' }}>
                      {member.image ? (
                        <img src={member.image} alt={member.name} className="w-full h-full object-cover" style={member.name === 'CA Archit Saxena' ? { objectPosition: 'center 18%' } : undefined} />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1B6575] to-[#3FAFBF] text-white text-5xl font-bold">DC</div>
                      )}
                    </div>

                    <h3 className="text-[1.52rem] leading-tight font-extrabold mb-1.5" style={{ color: '#1B6575' }}>
                      {member.name}
                    </h3>

                    <p className="text-[1.03rem] font-semibold mb-3" style={{ color: '#3FAFBF' }}>
                      {member.role}
                    </p>

                    <p className="text-sm text-slate-700 leading-7">{member.qualifications.join(', ')}</p>
                    <p className="text-xs font-semibold text-slate-500 mt-1">{member.location || 'Bhopal (M.P.)'}</p>
                  </div>
                </div>

                {/* Back */}
                <div
                  className="absolute inset-0 rounded-3xl overflow-hidden border border-[#3FAFBF]/30 bg-gradient-to-br from-[#0C4A56] via-[#1B6575] to-[#3FAFBF] shadow-[0_24px_55px_rgba(2,62,96,0.3)]"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className="p-6 h-full text-white flex flex-col items-center justify-center text-center">
                    <p className="text-xs font-bold tracking-[0.22em] uppercase text-white/90 mb-3">
                      Partner Profile
                    </p>
                    <h3 className="text-2xl font-bold leading-tight mb-2 text-white">{member.name}</h3>
                    <p className="text-sm font-semibold text-white/90 mb-3">{member.role}</p>

                    <ul className="space-y-2 text-[13px] leading-relaxed max-w-[92%] text-left">
  {member.briefProfile.map((line, idx) => (
    <li key={idx} className="flex items-start gap-2">
      <span className="text-green-300 mt-[2px]">✔</span>
      <span>{line}</span>
    </li>
  ))}
</ul>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamPreview;
