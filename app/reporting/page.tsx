
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';

export default function ReportingPage() {
  const [selectedStandard, setSelectedStandard] = useState('GRI');
  const [selectedPeriod, setSelectedPeriod] = useState('annual-2024');
  const [selectedFormat, setSelectedFormat] = useState('comprehensive');
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generationStep, setGenerationStep] = useState('');
  const [expandedStandard, setExpandedStandard] = useState('gri');
  const [currentPreviewStandard, setCurrentPreviewStandard] = useState('');
  const [standards, setStandards] = useState([
    {
      id: 'gri',
      name: 'GRI Standards',
      description: 'Global Reporting Initiative - Most widely used sustainability reporting standard',
      readiness: 95,
      selected: true,
      subsections: [
        { id: 'gri-101', name: 'GRI 101: Foundation', description: 'Fundamental concepts and requirements', readiness: 98 },
        { id: 'gri-102', name: 'GRI 102: General Disclosures', description: 'Organizational profile and governance', readiness: 96 },
        { id: 'gri-103', name: 'GRI 103: Management Approach', description: 'Management approach for material topics', readiness: 94 },
        { id: 'gri-200', name: 'GRI 200: Economic Topics', description: 'Economic performance and impacts', readiness: 92 },
        { id: 'gri-300', name: 'GRI 300: Environmental Topics', description: 'Environmental performance indicators', readiness: 97 },
        { id: 'gri-400', name: 'GRI 400: Social Topics', description: 'Social performance indicators', readiness: 94 }
      ]
    },
    {
      id: 'brsr',
      name: 'BRSR (India)',
      description: 'Business Responsibility and Sustainability Reporting for listed companies',
      readiness: 87,
      selected: false,
      subsections: [
        { id: 'brsr-a', name: 'Section A: General Disclosures', description: 'Corporate identity and business overview', readiness: 92 },
        { id: 'brsr-b', name: 'Section B: Management & Process', description: 'Governance structure and policies', readiness: 85 },
        { id: 'brsr-c', name: 'Section C: Principle-wise Performance', description: 'Performance against 9 BRSR principles', readiness: 84 },
        { id: 'brsr-p1', name: 'Principle 1: Ethics & Governance', description: 'Ethical conduct and governance practices', readiness: 88 },
        { id: 'brsr-p2', name: 'Principle 2: Product Lifecycle', description: 'Sustainable product and service lifecycle', readiness: 82 },
        { id: 'brsr-p3', name: 'Principle 3: Employee Well-being', description: 'Employee welfare and human rights', readiness: 89 },
        { id: 'brsr-p4', name: 'Principle 4: Stakeholder Engagement', description: 'Stakeholder interests and engagement', readiness: 86 },
        { id: 'brsr-p5', name: 'Principle 5: Human Rights', description: 'Human rights protection and promotion', readiness: 83 },
        { id: 'brsr-p6', name: 'Principle 6: Environment', description: 'Environmental protection and restoration', readiness: 91 }
      ]
    },
    {
      id: 'gresb',
      name: 'GRESB Standards',
      description: 'Global Real Estate Sustainability Benchmark - Real estate and infrastructure ESG assessment',
      readiness: 82,
      selected: false,
      subsections: [
        { id: 'gresb-management', name: 'Management Component', description: 'Organizational structure and sustainability policies', readiness: 88 },
        { id: 'gresb-performance', name: 'Performance Component', description: 'Quantitative environmental and social performance data', readiness: 85 },
        { id: 'gresb-development', name: 'Development Component', description: 'New construction and major renovation projects', readiness: 78 },
        { id: 'gresb-resilience', name: 'Resilience Module', description: 'Climate risk assessment and physical resilience', readiness: 82 },
        { id: 'gresb-health', name: 'Health & Wellbeing Module', description: 'Occupant health, safety, and wellbeing measures', readiness: 79 },
        { id: 'gresb-stakeholder', name: 'Stakeholder Engagement', description: 'Tenant engagement and community impact', readiness: 84 }
      ]
    },
    {
      id: 'adx',
      name: 'ADX ESG (UAE)',
      description: 'Abu Dhabi Securities Exchange ESG reporting requirements for UAE listed companies',
      readiness: 81,
      selected: false,
      subsections: [
        { id: 'adx-governance', name: 'Corporate Governance', description: 'Board structure, committees, and governance practices', readiness: 85 },
        { id: 'adx-environment', name: 'Environmental Management', description: 'Environmental impact management and disclosure', readiness: 78 },
        { id: 'adx-social', name: 'Social Performance', description: 'Employee welfare, community engagement, and social impact', readiness: 83 },
        { id: 'adx-stakeholder', name: 'Stakeholder Relations', description: 'Investor relations, customer engagement, and transparency', readiness: 80 },
        { id: 'adx-risk', name: 'Risk Management', description: 'ESG risk identification, assessment, and mitigation', readiness: 79 },
        { id: 'adx-strategy', name: 'Sustainability Strategy', description: 'Long-term ESG goals, targets, and performance metrics', readiness: 82 }
      ]
    }
  ]);

  const reportFormats = [
    {
      id: 'comprehensive',
      name: 'Comprehensive Report',
      description: 'Full detailed report with all metrics and narratives',
      pages: '50-80 pages'
    },
    {
      id: 'executive',
      name: 'Executive Summary',
      description: 'High-level overview with key highlights and KPIs',
      pages: '10-15 pages'
    },
    {
      id: 'regulatory',
      name: 'Regulatory Filing',
      description: 'Compliance-focused report for regulatory submission',
      pages: '30-50 pages'
    }
  ];

  const toggleStandard = (id) => {
    const updatedStandards = standards.map(std => ({ 
      ...std,
      selected: std.id === id ? !std.selected : false 
    }));
    setStandards(updatedStandards);

    const selectedStandard = updatedStandards.find(std => std.selected);
    if (selectedStandard) {
      setExpandedStandard(selectedStandard.id);
    } else {
      setExpandedStandard('');
    }
  };

  const handleGenerateFullReport = () => {
    setShowGenerateModal(true);
    setIsGenerating(true);
    setGenerationProgress(0);
    setGenerationStep('Initializing report generation...');

    const steps = [
      { progress: 15, step: 'Collecting ESG data from monitoring systems...' },
      { progress: 30, step: 'Analyzing environmental performance metrics...' },
      { progress: 45, step: 'Processing social impact indicators...' },
      { progress: 60, step: 'Evaluating governance compliance data...' },
      { progress: 75, step: 'Generating standard-specific disclosures...' },
      { progress: 90, step: 'Formatting report structure and layout...' },
      { progress: 100, step: 'Report generation completed successfully!' }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setGenerationProgress(steps[currentStep].progress);
        setGenerationStep(steps[currentStep].step);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsGenerating(false);
      }
    }, 1200);
  };

  const handlePreviewReport = (standardId = '') => {
    if (!standardId) {
      const selectedStd = standards.find(s => s.selected);
      standardId = selectedStd ? selectedStd.id : 'gri';
    }
    setCurrentPreviewStandard(standardId);
    setShowPreviewModal(true);
  };

  const getDetailedReportContent = (standardId) => {
    const standard = standards.find(s => s.id === standardId);
    if (!standard) return null;

    switch (standardId) {
      case 'gri':
        return {
          title: 'GRI Standards Sustainability Report 2024',
          subtitle: 'Comprehensive ESG Performance Report',
          executiveSummary: 'TechCorp Industries demonstrates strong commitment to sustainable development through comprehensive ESG initiatives. Our 2024 performance shows significant improvements across environmental, social, and governance metrics, with 25% reduction in carbon emissions, 47% women representation, and enhanced stakeholder engagement.',
          sections: [
            {
              title: 'GRI 101: Foundation & Reporting Principles',
              content: 'This report has been prepared in accordance with the GRI Standards: Core option. We have applied the Reporting Principles for defining report content (Stakeholder Inclusiveness, Sustainability Context, Materiality, and Completeness) and quality (Accuracy, Balance, Clarity, Comparability, Reliability, and Timeliness). Our materiality assessment identified 12 material topics through comprehensive stakeholder engagement involving 2,500+ participants across investor, employee, customer, and community groups.',
              metrics: [
                'Reporting boundary: 15 countries, 45 facilities, 12,847 employees',
                'Stakeholder engagement: 2,500+ participants across 6 stakeholder groups',
                'Material topics identified: 12 high-priority ESG topics',
                'Data coverage: 98% of operations by revenue',
                'External assurance: Limited assurance by KPMG India',
                'Reporting cycle: Annual with quarterly updates'
              ],
              charts: [
                'Materiality Matrix showing 12 material topics',
                'Stakeholder engagement process flowchart',
                'Reporting boundary coverage by geography'
              ]
            },
            {
              title: 'GRI 102: General Disclosures - Organizational Profile',
              content: 'TechCorp Industries Limited is a leading technology solutions provider headquartered in Mumbai, India. Established in 2010, we serve clients across 15 countries with comprehensive IT services, digital transformation solutions, and sustainable technology implementations. Our mission is to drive digital innovation while maintaining the highest standards of environmental stewardship and social responsibility.',
              metrics: [
                'Legal name: TechCorp Industries Limited',
                'Headquarters: Mumbai, Maharashtra, India',
                'Countries of operation: 15 (India, USA, UK, Germany, Singapore, etc.)',
                'Total employees: 12,847 (as of March 31, 2024)',
                'Revenue FY2024: ₹8,450 crores (USD 1.02 billion)',
                'Market capitalization: ₹45,600 crores (as of March 31, 2024)',
                'Primary stock exchanges: BSE, NSE (India)',
                'Business segments: IT Services (65%), Digital Solutions (25%), Consulting (10%)'
              ],
              charts: [
                'Revenue breakdown by geography and business segment',
                'Employee distribution across locations',
                'Growth trajectory over past 5 years'
              ]
            },
            {
              title: 'GRI 103: Management Approach for Material Topics',
              content: 'Our sustainability management approach is integrated into business strategy through dedicated ESG governance structure. The Board-level Sustainability Committee oversees ESG strategy, while operational teams implement initiatives across all material topics. We have established clear policies, targets, and monitoring mechanisms for each material topic identified through our comprehensive materiality assessment.',
              metrics: [
                'Board-level ESG oversight: Sustainability Committee with 4 independent directors',
                'ESG policies implemented: 15 comprehensive policies covering all material topics',
                'Sustainability targets: 25 quantitative targets with 2025 and 2030 timelines',
                'ESG training coverage: 100% of employees completed ESG awareness training',
                'Grievance mechanisms: 5 channels including anonymous reporting',
                'Stakeholder feedback integration: 78% of material concerns addressed'
              ],
              charts: [
                'ESG governance structure diagram',
                'Material topics management approach matrix',
                'Target achievement progress dashboard'
              ]
            },
            {
              title: 'GRI 200: Economic Performance & Value Creation',
              content: 'Our economic performance demonstrates sustainable growth while creating shared value for all stakeholders. We maintain strong financial health through diversified revenue streams, prudent capital allocation, and strategic investments in sustainable technologies. Our economic value distribution ensures fair returns to shareholders while supporting employee development, community investment, and environmental initiatives.',
              metrics: [
                'Total revenue: ₹8,450 crores (18% YoY growth)',
                'EBITDA margin: 22.5% (industry-leading performance)',
                'Economic value distributed: ₹7,890 crores to stakeholders',
                'Employee compensation: ₹4,250 crores (54% of revenue)',
                'Shareholder returns: ₹1,890 crores (dividends + buybacks)',
                'Community investment: ₹125 crores (1.5% of revenue)',
                'Tax contribution: ₹890 crores across all jurisdictions',
                'R&D investment: ₹456 crores (5.4% of revenue)'
              ],
              charts: [
                'Economic value creation and distribution waterfall',
                'Revenue growth and profitability trends',
                'Stakeholder value distribution pie chart'
              ]
            },
            {
              title: 'GRI 300: Environmental Performance & Climate Action',
              content: 'Environmental stewardship is central to our business strategy. We have implemented comprehensive environmental management systems across all operations, focusing on climate action, resource efficiency, and circular economy principles. Our science-based targets align with 1.5°C pathway, and we are committed to achieving net-zero emissions by 2030.',
              metrics: [
                'Total energy consumption: 125,000 MWh (18% reduction vs 2023)',
                'Renewable energy share: 67% (target: 75% by 2025, 100% by 2030)',
                'Scope 1 GHG emissions: 12,500 tCO2e (15% reduction)',
                'Scope 2 GHG emissions: 32,700 tCO2e (28% reduction)',
                'Scope 3 GHG emissions: 156,000 tCO2e (12% reduction)',
                'Water consumption: 890,000 m³ (12% reduction)',
                'Waste generated: 2,450 tonnes (8% reduction)',
                'Waste recycling rate: 78% (target: 85% by 2025)',
                'Green building certifications: 34 facilities (76% of portfolio)'
              ],
              charts: [
                'GHG emissions reduction trajectory vs science-based targets',
                'Energy consumption and renewable energy adoption',
                'Water usage efficiency and conservation measures',
                'Waste generation and circular economy initiatives'
              ]
            },
            {
              title: 'GRI 400: Social Performance & Human Capital',
              content: 'Our people-first approach drives social performance through comprehensive employee wellbeing, diversity & inclusion, and community engagement programs. We foster an inclusive workplace culture that promotes professional growth, work-life balance, and social impact. Our community investment focuses on education, digital literacy, and sustainable development in underserved communities.',
              metrics: [
                'Total employees: 12,847 (15% growth vs 2023)',
                'Employee satisfaction score: 4.2/5.0 (annual survey)',
                'Gender diversity: 47% women in workforce, 38% in leadership',
                'Employee turnover rate: 12.3% (below industry average of 18%)',
                'Training hours per employee: 45 hours annually',
                'Internal promotion rate: 68% of leadership positions filled internally',
                'Lost-time injury rate: 0.3 per 1,000 hours worked',
                'Health insurance coverage: 100% employees and families',
                'Community beneficiaries: 125,000 individuals reached',
                'Digital literacy training: 25,000 individuals trained'
              ],
              charts: [
                'Employee demographics and diversity metrics',
                'Employee engagement and satisfaction trends',
                'Training and development investment ROI',
                'Community impact measurement dashboard'
              ]
            },
            {
              title: 'GRI Governance & Ethics Framework',
              content: 'Strong governance foundation ensures ethical business conduct, transparency, and accountability. Our governance structure includes independent board oversight, comprehensive risk management, and robust compliance systems. We maintain zero tolerance for corruption and have implemented comprehensive ethics and compliance programs across all operations.',
              metrics: [
                'Board composition: 9 directors (6 independent, 3 women)',
                'Board meetings: 12 meetings (94% average attendance)',
                'Independent committees: 4 (Audit, Risk, Nomination, Sustainability)',
                'Ethics training completion: 98.5% of employees',
                'Code of conduct acknowledgment: 100% of employees',
                'Grievance cases reported: 45 (100% resolved within SLA)',
                'Anti-corruption policy coverage: 100% of operations',
                'Supplier ESG assessments: 89% of critical suppliers',
                'Data privacy compliance: 100% GDPR and local regulations',
                'Cybersecurity incidents: Zero material breaches'
              ],
              charts: [
                'Board composition and independence metrics',
                'Ethics and compliance training effectiveness',
                'Risk management framework maturity',
                'Supplier ESG performance scorecard'
              ]
            }
          ],
          assurance: 'This sustainability report has been subject to independent limited assurance by KPMG India in accordance with International Standard on Assurance Engagements (ISAE) 3000 (Revised). The assurance scope covered selected quantitative performance data and qualitative information for the reporting period April 1, 2023 to March 31, 2024.',
          nextSteps: [
            'Achieve 75% renewable energy by 2025',
            'Implement science-based targets validation',
            'Expand community impact programs to reach 200,000 beneficiaries',
            'Achieve gender parity in leadership by 2026',
            'Obtain third-party ESG rating improvement'
          ]
        };

      case 'brsr':
        return {
          title: 'Business Responsibility & Sustainability Report (BRSR) 2023-24',
          subtitle: 'Compliance Report for Listed Companies in India',
          executiveSummary: 'TechCorp Industries Limited presents its comprehensive BRSR report demonstrating commitment to the nine principles of business responsibility. Our integrated approach to sustainability has delivered measurable impact across environmental, social, and governance dimensions while maintaining strong financial performance and regulatory compliance.',
          sections: [
            {
              title: 'Section A: General Disclosures',
              content: 'TechCorp Industries Limited (CIN: L72900MH2010PLC198765) is a public limited company incorporated in India and listed on BSE and NSE. We are engaged in providing information technology services, digital transformation solutions, and technology consulting services to clients globally. Our registered office is located in Mumbai, Maharashtra, and we operate across 15 countries with a workforce of over 12,000 employees.',
              metrics: [
                'Corporate Identity Number (CIN): L72900MH2010PLC198765',
                'Registered office: 401, Tech Tower, Bandra Kurla Complex, Mumbai - 400051',
                'Corporate office: Same as registered office',
                'Email: investors@techcorp.com | Website: www.techcorp.com',
                'Financial year: April 1, 2023 to March 31, 2024',
                'Stock exchanges: BSE (Scrip Code: 532789), NSE (Symbol: TECHCORP)',
                'Business activity: Information Technology and Business Process Management',
                'NIC Code: 62013 - Software consultancy and supply',
                'Turnover: ₹8,450 crores | Net worth: ₹12,890 crores'
              ],
              charts: [
                'Corporate structure and subsidiary details',
                'Business segment contribution to revenue',
                'Geographic presence and operations map'
              ]
            },
            {
              title: 'Section B: Management and Process Disclosures',
              content: 'Our governance framework ensures effective oversight of business responsibility and sustainability initiatives. The Board of Directors, through the Sustainability Committee, provides strategic direction and monitors performance against established targets. We have implemented comprehensive policies, management systems, and stakeholder engagement processes to address material ESG topics.',
              metrics: [
                'Board oversight: Sustainability Committee with 4 independent directors',
                'Policy framework: 15 comprehensive BR&S policies approved by Board',
                'Management systems: ISO 14001, ISO 45001, ISO 27001 certified',
                'Stakeholder engagement: 6 stakeholder groups with structured engagement',
                'Grievance mechanism: 5 channels including online portal and helpline',
                'ESG training: 100% employees completed mandatory BR&S training',
                'Performance monitoring: Quarterly review by Sustainability Committee',
                'External assurance: Limited assurance by independent third party'
              ],
              charts: [
                'BR&S governance structure and reporting lines',
                'Policy implementation and compliance status',
                'Stakeholder engagement framework and frequency'
              ]
            },
            {
              title: 'Principle 1: Ethics, Transparency and Accountability',
              content: 'We conduct business with highest standards of ethics, transparency, and accountability. Our comprehensive Code of Conduct, supported by robust governance mechanisms, ensures ethical behavior across all operations. We maintain zero tolerance for corruption, fraud, and unethical practices while promoting transparency in all stakeholder interactions.',
              metrics: [
                'Code of conduct coverage: 100% employees and business partners',
                'Ethics training completion: 98.5% (12,647 employees trained)',
                'Conflict of interest declarations: 100% of senior management',
                'Whistleblower cases: 12 reported, 100% investigated and resolved',
                'Anti-corruption policy implementation: 100% of operations',
                'Supplier code of conduct adoption: 89% of critical suppliers',
                'Board independence: 67% independent directors',
                'Audit committee meetings: 8 meetings with 100% attendance',
                'Internal audit coverage: 95% of business processes',
                'Regulatory compliance score: 98.7% across all jurisdictions'
              ],
              charts: [
                'Ethics training effectiveness and completion rates',
                'Grievance resolution timeline and satisfaction',
                'Board composition and independence metrics'
              ]
            },
            {
              title: 'Principle 2: Product Lifecycle Sustainability',
              content: 'We integrate sustainability considerations throughout our service delivery lifecycle, from solution design to implementation and maintenance. Our sustainable technology solutions help clients reduce their environmental footprint while improving operational efficiency. We continuously innovate to develop eco-friendly digital solutions and promote circular economy principles.',
              metrics: [
                'Sustainable solution projects: 78% of total project portfolio',
                'Client carbon footprint reduction: 2.3 million tCO2e annually',
                'Green technology implementations: 156 projects delivered',
                'Energy-efficient solutions: 89% of infrastructure projects',
                'Lifecycle assessment coverage: 65% of major service offerings',
                'Client satisfaction on sustainability: 4.3/5.0 average rating',
                'Innovation investment: ₹456 crores (5.4% of revenue)',
                'Patents filed: 23 sustainability-related innovations',
                'Circular economy initiatives: 34 projects implemented',
                'Sustainable procurement: 67% of suppliers meet ESG criteria'
              ],
              charts: [
                'Sustainable solution portfolio growth',
                'Client environmental impact reduction',
                'Innovation pipeline and patent portfolio'
              ]
            },
            {
              title: 'Principle 3: Employee Wellbeing and Human Rights',
              content: 'Employee wellbeing and human rights protection are fundamental to our business approach. We provide comprehensive healthcare, professional development opportunities, and maintain safe working environments. Our diversity and inclusion initiatives ensure equal opportunities for all employees while promoting work-life balance and mental health support.',
              metrics: [
                'Total employees: 12,847 (15% growth vs previous year)',
                'Employee turnover rate: 12.3% (below industry average)',
                'Health insurance coverage: 100% employees and dependents',
                'Mental health support programs: 15 initiatives launched',
                'Skill development investment: ₹287 crores (3.4% of revenue)',
                'Internal promotion rate: 68% of leadership positions filled internally',
                'Gender pay equity: 98% parity achieved across all levels',
                'Workplace safety incidents: Zero fatalities, 0.3 LTIR',
                'Employee satisfaction: 4.2/5.0 (annual engagement survey)',
                'Work-life balance score: 4.1/5.0 (employee feedback)'
              ],
              charts: [
                'Employee demographics and diversity trends',
                'Health and safety performance indicators',
                'Training and development investment ROI'
              ]
            },
            {
              title: 'Principle 4: Stakeholder Engagement and Materiality',
              content: 'We maintain structured engagement with all stakeholder groups to understand their expectations and integrate feedback into business strategy. Our materiality assessment process identifies and prioritizes ESG topics based on stakeholder input and business impact. Regular communication ensures transparency and builds trust with all stakeholder communities.',
              metrics: [
                'Stakeholder groups engaged: 6 primary groups identified',
                'Engagement frequency: Quarterly for investors, monthly for employees',
                'Materiality assessment: 12 material topics identified and prioritized',
                'Stakeholder feedback incorporation: 78% of concerns addressed',
                'Investor meetings: 156 sessions conducted during the year',
                'Customer satisfaction: 4.4/5.0 average rating',
                'Community consultations: 45 sessions in operational areas',
                'Supplier engagement: 234 suppliers participated in ESG assessments',
                'Employee engagement score: 87% (annual survey)',
                'Media interactions: 89 interviews and press interactions'
              ],
              charts: [
                'Stakeholder mapping and engagement matrix',
                'Materiality assessment results and prioritization',
                'Stakeholder satisfaction trends over time'
              ]
            },
            {
              title: 'Principle 5: Human Rights Protection and Promotion',
              content: 'We are committed to respecting and promoting human rights across our operations and value chain. Our human rights policy, based on UN Global Compact principles, ensures protection of fundamental rights including freedom of association, non-discrimination, and fair labor practices. We conduct regular human rights impact assessments and provide grievance mechanisms for rights-related concerns.',
              metrics: [
                'Human rights policy coverage: 100% of operations and suppliers',
                'Human rights training: 95% of employees completed training',
                'Child labor incidents: Zero cases reported or identified',
                'Forced labor assessments: 100% of high-risk suppliers assessed',
                'Freedom of association: 78% of employees covered by collective agreements',
                'Non-discrimination cases: 8 reported, 100% resolved satisfactorily',
                'Equal opportunity employment: 47% women, 23% from minority groups',
                'Supplier human rights audits: 67% of critical suppliers audited',
                'Community rights impact: Zero negative impacts identified',
                'Human rights grievances: 15 cases, average resolution time 21 days'
              ],
              charts: [
                'Human rights risk assessment matrix',
                'Supplier human rights compliance status',
                'Diversity and inclusion progress metrics'
              ]
            },
            {
              title: 'Principle 6: Environmental Protection and Restoration',
              content: 'Environmental protection is integral to our business strategy and operations. We have implemented comprehensive environmental management systems, set science-based targets for emissions reduction, and invest in renewable energy and resource efficiency. Our environmental initiatives contribute to climate action, biodiversity conservation, and sustainable resource management.',
              metrics: [
                'Total GHG emissions: 201,200 tCO2e (22% reduction vs baseline)',
                'Renewable energy adoption: 67% of total consumption',
                'Energy intensity reduction: 18% improvement vs 2020 baseline',
                'Water consumption: 890,000 m³ (12% reduction)',
                'Waste recycling rate: 78% (target: 85% by 2025)',
                'Green building certifications: 34 facilities certified',
                'Biodiversity projects: 12 conservation initiatives supported',
                'Environmental compliance: 100% regulatory adherence',
                'Carbon offset investments: 25,000 tCO2e through verified projects',
                'Environmental training: 100% employees completed awareness programs'
              ],
              charts: [
                'GHG emissions reduction trajectory',
                'Renewable energy adoption progress',
                'Environmental performance dashboard'
              ]
            },
            {
              title: 'Principle 7: Public Policy and Advocacy',
              content: 'We engage constructively in public policy development related to technology, sustainability, and business responsibility. Our advocacy efforts focus on promoting digital inclusion, environmental protection, and sustainable business practices. We participate in industry associations and policy forums to contribute to regulatory frameworks that support sustainable development.',
              metrics: [
                'Industry association memberships: 15 key organizations',
                'Policy submissions: 8 responses to government consultations',
                'Advocacy initiatives: 12 campaigns on digital inclusion and sustainability',
                'Regulatory engagement: 25 meetings with policymakers',
                'Industry leadership roles: 6 board positions in trade associations',
                'Public-private partnerships: 4 initiatives on digital infrastructure',
                'Policy research contributions: 3 white papers published',
                'Stakeholder consultations: 18 multi-stakeholder forums participated',
                'Thought leadership: 45 speaking engagements at policy events',
                'Regulatory compliance: 100% adherence to lobbying regulations'
              ],
              charts: [
                'Policy engagement framework and priorities',
                'Industry association participation map',
                'Public policy impact measurement'
              ]
            },
            {
              title: 'Principle 8: Inclusive Growth and Equitable Development',
              content: 'We promote inclusive growth through our business operations, community investments, and social impact initiatives. Our programs focus on digital literacy, skill development, and economic empowerment of underserved communities. We prioritize local sourcing, support small businesses, and create opportunities for marginalized groups.',
              metrics: [
                'Community investment: ₹125 crores (1.5% of PAT)',
                'Beneficiaries reached: 125,000 individuals across programs',
                'Digital literacy training: 25,000 individuals trained',
                'Skill development programs: 15,000 youth trained in digital skills',
                'Women empowerment: 8,500 women entrepreneurs supported',
                'Local sourcing: 45% of procurement from local suppliers',
                'MSME partnerships: 234 small and medium enterprises engaged',
                'Rural development: 67 villages covered under digital inclusion',
                'Education support: 12,000 students benefited from scholarship programs',
                'Healthcare access: 45,000 individuals provided healthcare services'
              ],
              charts: [
                'Community impact measurement dashboard',
                'Inclusive growth program reach and effectiveness',
                'Local economic development contribution'
              ]
            },
            {
              title: 'Principle 9: Customer Value and Responsible Marketing',
              content: 'We are committed to providing superior customer value through innovative, reliable, and sustainable solutions. Our marketing practices are ethical, transparent, and comply with all regulatory requirements. We prioritize customer data protection, service quality, and responsible communication while building long-term partnerships based on trust and mutual value creation.',
              metrics: [
                'Customer satisfaction: 4.4/5.0 (annual survey of 2,500+ clients)',
                'Service quality metrics: 99.7% uptime, 4.2/5.0 quality rating',
                'Customer retention rate: 94% (industry-leading performance)',
                'Data privacy compliance: 100% GDPR and local regulations',
                'Cybersecurity incidents: Zero material data breaches',
                'Marketing compliance: 100% adherence to advertising standards',
                'Customer grievance resolution: 98% resolved within SLA',
                'Innovation delivery: 156 new solutions launched',
                'Customer training: 15,000 client personnel trained on new technologies',
                'Responsible AI implementation: 89% of AI solutions include ethics framework'
              ],
              charts: [
                'Customer satisfaction and loyalty trends',
                'Service quality and reliability metrics',
                'Data protection and cybersecurity performance'
              ]
            }
          ],
          assurance: 'This BRSR report has been subject to independent limited assurance by M/s. KPMG India, Chartered Accountants, in accordance with the Standards on Assurance Engagements (SAE) 3000. The assurance covers selected quantitative data and qualitative information for the financial year 2023-24.',
          nextSteps: [
            'Enhance ESG data management and reporting systems',
            'Expand community impact programs to reach 200,000 beneficiaries',
            'Achieve carbon neutrality by 2030 through science-based targets',
            'Strengthen supplier ESG assessment and development programs',
            'Implement advanced analytics for ESG performance monitoring'
          ]
        };

      case 'gresb':
        return {
          title: 'GRESB Real Estate Sustainability Assessment Report 2024',
          subtitle: 'Global ESG Benchmark for Real Estate Portfolio',
          executiveSummary: 'TechCorp Real Estate Division achieved a GRESB Score of 82/100, ranking in the top quartile of global real estate companies. Our comprehensive sustainability strategy across 45 properties demonstrates leadership in environmental performance, social impact, and governance practices within the real estate sector.',
          sections: [
            {
              title: 'Management Component - Organizational Structure & Policies',
              content: 'Our real estate portfolio management incorporates comprehensive ESG policies, targets, and implementation measures across all properties. The dedicated Real Estate Sustainability team, reporting to the Chief Sustainability Officer, ensures consistent implementation of sustainability initiatives across our 4.2 million sq ft portfolio spanning office, retail, and mixed-use developments.',
              metrics: [
                'ESG policy implementation: 88% coverage across portfolio',
                'Sustainability certifications: 34 properties (76% of portfolio)',
                'Energy management systems: 78% of properties equipped',
                'Water management programs: 85% coverage with smart monitoring',
                'Waste management protocols: 92% implementation with circular economy focus',
                'Green building standards: LEED, BREEAM, IGBC certifications',
                'Sustainability team: 15 dedicated professionals',
                'Tenant engagement programs: 67% participation rate',
                'Supplier ESG requirements: 89% of service providers compliant',
                'Sustainability reporting: Quarterly performance dashboards'
              ],
              charts: [
                'Portfolio sustainability certification status',
                'ESG policy implementation across property types',
                'Management system coverage and effectiveness'
              ]
            },
            {
              title: 'Performance Component - Environmental & Social Metrics',
              content: 'Environmental and social performance data demonstrates continuous improvement in resource efficiency, emissions reduction, and tenant satisfaction. Our data-driven approach enables precise monitoring and optimization of sustainability performance across all properties, with year-over-year improvements in key indicators.',
              metrics: [
                'Energy intensity: 145 kWh/m² (12% improvement vs 2023)',
                'Water intensity: 1.8 m³/m² (8% improvement vs 2023)',
                'GHG intensity: 45 kgCO2e/m² (15% improvement vs 2023)',
                'Renewable energy: 67% of total consumption',
                'Waste diversion rate: 78% (target: 85% by 2025)',
                'Tenant satisfaction: 4.2/5.0 (annual survey)',
                'Green certification coverage: 67% of portfolio by area',
                'Indoor air quality: 95% compliance with WHO standards',
                'Water recycling: 34% of total consumption',
                'Biodiversity initiatives: 12 properties with green infrastructure'
              ],
              charts: [
                'Energy and water intensity trends over 5 years',
                'GHG emissions reduction trajectory',
                'Tenant satisfaction and engagement metrics'
              ]
            },
            {
              title: 'Development Component - New Construction & Renovations',
              content: 'New construction and major renovation projects incorporate advanced sustainability features and green building standards. Our development pipeline prioritizes net-zero energy buildings, resilient design, and occupant wellbeing. All new projects target highest levels of green building certification and integrate innovative sustainable technologies.',
              metrics: [
                'Green building certifications: 89% of new projects (LEED Gold or higher)',
                'Sustainable material usage: 75% average across projects',
                'Construction waste diversion: 82% from landfills',
                'Energy performance improvement: 25% better than baseline codes',
                'Water efficiency measures: 95% of projects include advanced systems',
                'Renewable energy integration: 78% of new buildings',
                'Resilient design features: 100% of projects in climate risk areas',
                'Sustainable transportation: 67% of projects near public transit',
                'Green infrastructure: 45% of projects include living systems',
                'Innovation credits: Average 3.2 LEED innovation points per project'
              ],
              charts: [
                'Development pipeline sustainability features',
                'Green building certification achievement rates',
                'Construction sustainability performance metrics'
              ]
            },
            {
              title: 'Resilience Module - Climate Risk & Physical Resilience',
              content: 'Climate resilience is integrated into our portfolio strategy through comprehensive risk assessment, adaptation planning, and resilient infrastructure investments. We conduct detailed climate risk assessments for all properties and implement targeted resilience measures to protect assets and occupants from climate-related impacts.',
              metrics: [
                'Climate risk assessments: 100% of properties assessed',
                'Physical risk exposure: 23% of portfolio in high-risk areas',
                'Resilience investments: ₹45 crores allocated for adaptation measures',
                'Flood protection: 89% of at-risk properties protected',
                'Extreme heat mitigation: 78% of properties with cooling resilience',
                'Backup power systems: 67% of critical facilities equipped',
                'Water security measures: 85% of properties with backup systems',
                'Emergency preparedness: 100% of properties with updated plans',
                'Insurance coverage: 98% of climate risks covered',
                'Tenant resilience training: 1,200 occupants trained annually'
              ],
              charts: [
                'Climate risk exposure by property and risk type',
                'Resilience investment allocation and ROI',
                'Emergency preparedness and response effectiveness'
              ]
            },
            {
              title: 'Health & Wellbeing Module - Occupant Experience',
              content: 'Occupant health and wellbeing are enhanced through improved indoor environmental quality, natural lighting, wellness amenities, and health-focused building operations. Our comprehensive approach addresses physical, mental, and social wellbeing of all building occupants through evidence-based design and operational strategies.',
              metrics: [
                'Indoor air quality monitoring: 78% of buildings with real-time systems',
                'Natural light access: 85% of occupied spaces meet standards',
                'Wellness amenities: 156 facilities (fitness, meditation, outdoor spaces)',
                'Health-focused certifications: 23 buildings (WELL, Fitwel)',
                'Occupant comfort surveys: 4.3/5.0 average satisfaction',
                'Active design features: 67% of buildings promote physical activity',
                'Biophilic design elements: 45% of properties include nature integration',
                'Mental health support: 12 properties with dedicated wellness programs',
                'Healthy food options: 89% of properties with nutritious dining',
                'Community spaces: 234 areas designed for social interaction'
              ],
              charts: [
                'Indoor environmental quality performance dashboard',
                'Occupant satisfaction and wellbeing metrics',
                'Health and wellness amenity utilization rates'
              ]
            },
            {
              title: 'Stakeholder Engagement - Tenant & Community Relations',
              content: 'Comprehensive stakeholder engagement ensures alignment with tenant needs, community expectations, and investor requirements. Our structured approach includes regular communication, feedback collection, and collaborative sustainability initiatives that create shared value for all stakeholders.',
              metrics: [
                'Tenant engagement rate: 67% active participation in sustainability programs',
                'Community consultations: 45 sessions conducted annually',
                'Investor ESG meetings: 78 sessions with institutional investors',
                'Sustainability committees: 12 tenant-led committees established',
                'Green lease adoption: 89% of new leases include sustainability clauses',
                'Tenant satisfaction: 4.2/5.0 on sustainability initiatives',
                'Community investment: ₹28 crores in local development projects',
                'Stakeholder feedback integration: 82% of suggestions implemented',
                'Sustainability reporting: Quarterly updates to all stakeholder groups',
                'Partnership initiatives: 34 collaborative sustainability projects'
              ],
              charts: [
                'Stakeholder engagement frequency and satisfaction',
                'Tenant sustainability program participation',
                'Community impact and investment distribution'
              ]
            }
          ],
          assurance: 'This GRESB assessment has been validated through independent verification of data quality and methodology by EY India. The assessment covers 100% of our real estate portfolio by floor area and includes third-party validation of key performance indicators.',
          nextSteps: [
            'Target GRESB 5-star rating by 2025',
            'Achieve net-zero carbon portfolio by 2030',
            'Implement AI-driven building optimization across all properties',
            'Expand health and wellbeing certifications to 50% of portfolio',
            'Develop climate resilience master plan for high-risk assets'
          ]
        };

      case 'adx':
        return {
          title: 'ADX ESG Disclosure Report 2024 - UAE Listed Company',
          subtitle: 'Abu Dhabi Securities Exchange ESG Compliance Report',
          executiveSummary: 'TechCorp MENA demonstrates strong ESG performance aligned with UAE Vision 2071 and ADX ESG reporting requirements. Our comprehensive approach to sustainability supports the UAE\'s transition to a knowledge-based economy while delivering superior returns to shareholders and positive impact to communities.',
          sections: [
            {
              title: 'Corporate Governance - Board Structure & Oversight',
              content: 'Our governance structure complies with UAE corporate governance regulations and international best practices, ensuring transparency, accountability, and effective oversight of business operations and ESG performance. The Board provides strategic direction while maintaining independence and diversity in decision-making processes.',
              metrics: [
                'Board composition: 9 directors (6 independent, 3 executive)',
                'Board diversity: 33% women directors, 44% UAE nationals',
                'Board meetings held: 12 meetings (94% average attendance)',
                'Independent committees: 4 (Audit, Risk, Nomination, ESG)',
                'Audit committee meetings: 8 quarterly reviews conducted',
                'Risk committee effectiveness: 4.5/5.0 self-assessment score',
                'Director training hours: 24 hours per director annually',
                'Board evaluation: Annual independent assessment completed',
                'Regulatory compliance score: 98.7% across all requirements',
                'Shareholder rights protection: 100% compliance with ADX rules'
              ],
              charts: [
                'Board composition and independence metrics',
                'Committee structure and effectiveness ratings',
                'Governance compliance scorecard'
              ]
            },
            {
              title: 'Environmental Management - Climate Action & Resource Efficiency',
              content: 'Environmental impact management aligns with UAE Vision 2071 and supports the nation\'s sustainability objectives including the Net Zero by 2050 Strategic Initiative. Our comprehensive environmental strategy addresses climate change, resource efficiency, and circular economy principles across all operations.',
              metrics: [
                'Carbon footprint reduction: 22% vs 2020 baseline (Scope 1+2)',
                'Renewable energy adoption: 45% of total consumption',
                'Solar energy capacity: 12 MW installed across facilities',
                'Water conservation: 18% improvement in efficiency',
                'Waste reduction: 35% decrease in landfill waste',
                'Circular economy initiatives: 23 projects implemented',
                'Environmental compliance: 100% regulatory adherence',
                'Green building certifications: 78% of facilities certified',
                'Biodiversity conservation: 8 projects supporting UAE ecosystems',
                'Environmental training: 100% employees completed awareness programs'
              ],
              charts: [
                'GHG emissions reduction trajectory vs UAE targets',
                'Renewable energy adoption and solar capacity',
                'Water and waste management performance'
              ]
            },
            {
              title: 'Social Performance - Emiratization & Community Development',
              content: 'Social responsibility initiatives focus on Emiratization, employee development, and community engagement supporting UAE\'s social development goals. Our programs contribute to human capital development, cultural preservation, and inclusive economic growth across the UAE.',
              metrics: [
                'UAE national employment: 67% of workforce (above ADX guidance)',
                'Emiratization in leadership: 45% of senior management positions',
                'Employee development investment: AED 45 million annually',
                'Training hours per UAE national: 52 hours annually',
                'Gender diversity: 42% women in workforce, 38% in leadership',
                'Employee satisfaction: 4.3/5.0 (annual engagement survey)',
                'Community investment: AED 28 million annually',
                'Youth development programs: 2,500 UAE nationals trained',
                'Health & safety performance: Zero lost-time injuries',
                'Cultural heritage support: 12 initiatives preserving UAE traditions'
              ],
              charts: [
                'Emiratization progress and leadership representation',
                'Employee development and satisfaction metrics',
                'Community impact and investment allocation'
              ]
            },
            {
              title: 'Stakeholder Relations - Transparency & Engagement',
              content: 'Comprehensive stakeholder engagement ensures transparent communication with investors, customers, employees, regulators, and communities. Our structured approach builds trust, incorporates feedback, and creates shared value for all stakeholder groups while maintaining highest standards of disclosure and transparency.',
              metrics: [
                'Investor meetings conducted: 156 sessions annually',
                'Analyst coverage: 12 regional and international analysts',
                'Customer satisfaction: 4.4/5.0 rating (quarterly surveys)',
                'Employee engagement score: 87% (annual survey)',
                'Regulatory interactions: 45 meetings with UAE authorities',
                'Community consultations: 34 sessions in operational areas',
                'Media interactions: 89 interviews and press engagements',
                'Transparency index rating: A+ grade from regional ESG agencies',
                'Stakeholder feedback incorporation: 78% of material concerns addressed',
                'Digital engagement: 125,000 stakeholder interactions online'
              ],
              charts: [
                'Stakeholder engagement frequency and satisfaction',
                'Investor relations performance metrics',
                'Transparency and disclosure effectiveness'
              ]
            },
            {
              title: 'Risk Management - ESG Risk Integration',
              content: 'ESG risk identification, assessment, and mitigation are integrated into enterprise risk management framework. Our comprehensive approach addresses climate risks, social risks, governance risks, and emerging sustainability challenges while ensuring business resilience and long-term value creation.',
              metrics: [
                'ESG risks identified: 25 material risks across E, S, G categories',
                'Risk assessment frequency: Quarterly reviews by Risk Committee',
                'Climate risk scenarios: 3 scenarios (1.5°C, 2°C, 4°C) analyzed',
                'Physical risk exposure: 15% of assets in high-risk areas',
                'Transition risk mitigation: 89% of identified risks addressed',
                'Social risk monitoring: 12 key indicators tracked monthly',
                'Governance risk controls: 95% effectiveness rating',
                'Risk management training: 100% of senior management certified',
                'Insurance coverage: 98% of ESG risks covered',
                'Crisis management: 4 ESG-related scenarios tested annually'
              ],
              charts: [
                'ESG risk heat map and materiality matrix',
                'Climate risk exposure and mitigation strategies',
                'Risk management framework effectiveness'
              ]
            },
            {
              title: 'Sustainability Strategy - Long-term Goals & Performance',
              content: 'Long-term ESG goals, targets, and performance metrics align with UAE national priorities and international best practices. Our sustainability strategy supports the UAE\'s vision for sustainable development while creating competitive advantages and stakeholder value through integrated ESG performance.',
              metrics: [
                'Sustainability targets: 30 quantitative targets with 2025/2030 timelines',
                'Target achievement rate: 82% of 2024 targets met or exceeded',
                'ESG performance improvement: 15% year-over-year enhancement',
                'Sustainability investment: AED 125 million allocated for 2024-2026',
                'Innovation in sustainability: 18 new initiatives launched',
                'ESG rating improvements: Upgraded by 3 major rating agencies',
                'Stakeholder value creation: AED 890 million ESG-driven value',
                'Sustainability reporting: Quarterly progress updates published',
                'External recognition: 8 sustainability awards received',
                'Future readiness: 92% preparedness for emerging ESG regulations'
              ],
              charts: [
                'Sustainability target achievement dashboard',
                'ESG performance trends and benchmarking',
                'Sustainability investment allocation and ROI'
              ]
            }
          ],
          assurance: 'This ADX ESG disclosure report has been subject to independent limited assurance by PwC Middle East in accordance with International Standard on Assurance Engagements (ISAE) 3000. The assurance covers ESG data and disclosures for the calendar year 2024.',
          nextSteps: [
            'Align with UAE Net Zero by 2050 Strategic Initiative',
            'Enhance Emiratization to 75% by 2026',
            'Implement advanced ESG data analytics and AI',
            'Expand community impact programs across all Emirates',
            'Achieve top-quartile ESG ratings in MENA region'
          ]
        };

      default:
        return null;
    }
  };

  const getSelectedStandardsText = () => {
    const selected = standards.filter(s => s.selected);
    if (selected.length === 0) return 'No standards selected';
    if (selected.length === 1) return selected[0].name;
    return `${selected.length} standards selected`
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Breadcrumb Navigation */}
      <div className="px-4 sm:px-6 pt-4 sm:pt-6">
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
          <Link href="/" className="hover:text-emerald-600 cursor-pointer whitespace-nowrap">
            Home
          </Link>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-s-line"></i>
          </div>
          <span className="text-emerald-600 font-medium">ESG Reporting</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        {/* Report Generator */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Standard Selection */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Select Reporting Standard</h2>
              <div className="grid grid-cols-1 gap-4">
                {standards.map((standard) => (
                  <div key={standard.id}>
                    <div
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${
                        standard.selected
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => toggleStandard(standard.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <div
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                standard.selected
                                  ? 'border-emerald-500 bg-emerald-500'
                                  : 'border-gray-300'
                              }`}
                            >
                              {standard.selected && <i className="ri-check-line text-white text-xs"></i>}
                            </div>
                            <h3 className="font-semibold text-gray-900">{standard.name}</h3>
                            <span
                              className={`px-2 py-1 rounded-full text-xs ${
                                standard.readiness >= 90
                                  ? 'bg-green-100 text-green-800'
                                  : standard.readiness >= 80
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {standard.readiness}%
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (standard.selected) {
                                  setExpandedStandard(expandedStandard === standard.id ? '' : standard.id);
                                }
                              }}
                              className={`ml-2 cursor-pointer ${
                                standard.selected
                                  ? 'text-gray-400 hover:text-gray-600'
                                  : 'text-gray-300 cursor-not-allowed'
                              }`}
                              disabled={!standard.selected}
                            >
                              <i className={`ri-arrow-${expandedStandard === standard.id && standard.selected ? 'up' : 'down'}-s-line`}></i>
                            </button>
                          </div>
                          <p className="text-sm text-gray-600">{standard.description}</p>
                        </div>
                        <div className="ml-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePreviewReport(standard.id);
                            }}
                            className="px-3 py-1 text-xs border border-emerald-600 text-emerald-600 rounded hover:bg-emerald-50 cursor-pointer transition-colors whitespace-nowrap"
                          >
                            Preview
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Subsections - Only show for selected standards */}
                    {expandedStandard === standard.id && standard.selected && (
                      <div className="mt-3 ml-6 space-y-2">
                        {standard.subsections.map((subsection) => (
                          <div
                            key={subsection.id}
                            className="p-3 bg-gray-50 rounded-lg border border-gray-200"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-1">
                                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                                  <h4 className="text-sm font-medium text-gray-900">{subsection.name}</h4>
                                  <span
                                    className={`px-2 py-1 rounded-full text-xs ${
                                      subsection.readiness >= 90
                                        ? 'bg-green-100 text-green-800'
                                        : subsection.readiness >= 80
                                        ? 'bg-yellow-100 text-yellow-800'
                                        : 'bg-red-100 text-red-800'
                                    }`}
                                  >
                                    {subsection.readiness}%
                                  </span>
                                </div>
                                <p className="text-xs text-gray-600 ml-5">{subsection.description}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Report Configuration */}
          <div className="space-y-6">
            {/* Report Configuration */}
            <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Report Configuration</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Reporting Period</label>
                  <select
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent pr-8"
                  >
                    <option value="annual-2024">Annual 2024</option>
                    <option value="annual-2023">Annual 2023</option>
                    <option value="q4-2024">Q4 2024</option>
                    <option value="q3-2024">Q3 2024</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Report Format</label>
                  <select
                    value={selectedFormat}
                    onChange={(e) => setSelectedFormat(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent pr-8"
                  >
                    {reportFormats.map((format) => (
                      <option key={format.id} value={format.id}>
                        {format.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 mt-6">
                  <button
                    onClick={handlePreviewReport}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <i className="ri-eye-line"></i>
                    <span>Preview Report</span>
                  </button>
                  <button
                    onClick={handleGenerateFullReport}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <i className="ri-file-add-line"></i>
                    <span>Generate Full Report</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Data Completeness */}
            <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Data Completeness</h3>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Environmental</span>
                    <span className="font-medium">95%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Social</span>
                    <span className="font-medium">88%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Governance</span>
                    <span className="font-medium">92%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-6 sm:mt-8 pt-6 border-t space-y-4 sm:space-y-0">
          <div className="text-sm text-gray-600">
            <span className="text-emerald-600 font-medium">ESG Reporting</span>
            <br />
            <span>Generate comprehensive sustainability reports</span>
            <br />
            <span suppressHydrationWarning={true}>Last updated: {new Date().toLocaleString()}</span>
          </div>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
            <Link href="/monitoring">
              <button className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 sm:px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer whitespace-nowrap">
                <i className="ri-arrow-left-line"></i>
                <span>Back to Monitoring</span>
              </button>
            </Link>
            <button className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 sm:px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap">
              <span>Schedule Report</span>
              <i className="ri-calendar-line"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Report Generation Modal */}
      {showGenerateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-blue-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    {isGenerating ? (
                      <i className="ri-loader-4-line text-2xl animate-spin"></i>
                    ) : (
                      <i className="ri-check-line text-2xl"></i>
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">
                      {isGenerating ? 'Generating Report' : 'Report Ready'}
                    </h2>
                    <p className="text-emerald-100">
                      {isGenerating ? 'Please wait while we prepare your report' : 'Your ESG report has been generated successfully'}
                    </p>
                  </div>
                </div>
                {!isGenerating && (
                  <button
                    onClick={() => setShowGenerateModal(false)}
                    className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                )}
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {isGenerating ? (
                <div className="space-y-6">
                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progress</span>
                      <span>{generationProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-emerald-500 to-blue-500 h-3 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${generationProgress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Current Step */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                        <i className="ri-loader-4-line text-emerald-600 animate-spin"></i>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Current Step</p>
                        <p className="text-xs text-gray-600">{generationStep}</p>
                      </div>
                    </div>
                  </div>

                  {/* Report Configuration Summary */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-3">Report Configuration</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Standards:</span>
                        <span className="font-medium">{getSelectedStandardsText()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Period:</span>
                        <span className="font-medium">{selectedPeriod}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Format:</span>
                        <span className="font-medium">
                          {reportFormats.find((f) => f.id === selectedFormat)?.name}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 text-center">
                  {/* Success Icon */}
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                    <i className="ri-check-line text-emerald-600 text-2xl"></i>
                  </div>

                  {/* Report Details */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">ESG Report Generated Successfully</h3>
                    <p className="text-gray-600 mb-4">
                      Your comprehensive {getSelectedStandardsText()} report for {selectedPeriod} is ready for download.
                    </p>
                  </div>

                  {/* Report Statistics */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-emerald-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-emerald-600">67</div>
                      <div className="text-xs text-emerald-600">Pages</div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-blue-600">145</div>
                      <div className="text-xs text-blue-600">Metrics</div>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-purple-600">23</div>
                      <div className="text-xs text-purple-600">Charts</div>
                    </div>
                  </div>

                  {/* Download Options */}
                  <div className="space-y-3">
                    <button className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer transition-colors">
                      <i className="ri-download-line"></i>
                      <span>Download PDF Report</span>
                    </button>

                    <div className="grid grid-cols-2 gap-3">
                      <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors text-sm">
                        <i className="ri-file-excel-line"></i>
                        <span>Download Excel</span>
                      </button>
                      <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors text-sm">
                        <i className="ri-share-line"></i>
                        <span>Share Report</span>
                      </button>
                    </div>
                  </div>

                  {/* Next Steps */}
                  <div className="bg-blue-50 rounded-lg p-4 text-left">
                    <h4 className="font-medium text-blue-900 mb-2">Next Steps</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li className="flex items-center space-x-2">
                        <i className="ri-check-line text-xs"></i>
                        <span>Review the generated report for accuracy</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <i className="ri-eye-line text-xs"></i>
                        <span>Consider third-party verification if needed</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <i className="ri-calendar-line text-xs"></i>
                        <span>Schedule regular report updates</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            {!isGenerating && (
              <div className="p-6 border-t bg-gray-50 flex justify-between">
                <button
                  onClick={() => setShowGenerateModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer whitespace-nowrap"
                >
                  Close
                </button>
                <div className="flex space-x-3">
                  <button className="px-4 py-2 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 cursor-pointer whitespace-nowrap">
                    Preview Report
                  </button>
                  <button className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap">
                    Download PDF
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Enhanced Preview Report Modal */}
      {showPreviewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-blue-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <i className="ri-file-text-line text-2xl"></i>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">
                      {getDetailedReportContent(currentPreviewStandard)?.title || 'ESG Report Preview'}
                    </h2>
                    <p className="text-emerald-100">
                      {getDetailedReportContent(currentPreviewStandard)?.subtitle || `${selectedPeriod} • ${reportFormats.find((f) => f.id === selectedFormat)?.name}`}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPreviewModal(false)}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-8">
                {/* Report Cover */}
                <div className="text-center mb-12 pb-8 border-b border-gray-200">
                  <div className="w-20 h-20 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl font-bold text-white font-['Pacifico']">logo</span>
                  </div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-4">TechCorp Industries</h1>
                  <h2 className="text-2xl text-gray-700 mb-4">
                    {getDetailedReportContent(currentPreviewStandard)?.title || 'Sustainability Report'}
                  </h2>
                  <div className="text-lg text-gray-600 mb-6">{selectedPeriod.toUpperCase()}</div>

                  {/* Executive Summary */}
                  <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl p-6 border border-emerald-200 max-w-4xl mx-auto">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Executive Summary</h3>
                    <p className="text-gray-700 leading-relaxed text-left">
                      {getDetailedReportContent(currentPreviewStandard)?.executiveSummary || 'Comprehensive ESG performance report demonstrating our commitment to sustainable business practices and stakeholder value creation through environmental stewardship, social responsibility, and governance excellence.'}
                    </p>
                  </div>
                </div>

                {/* Report Sections */}
                {getDetailedReportContent(currentPreviewStandard)?.sections.map((section, index) => (
                  <div key={index} className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center space-x-4">
                      <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                        <span className="text-emerald-600 font-bold text-lg">{index + 1}</span>
                      </div>
                      <span>{section.title}</span>
                    </h2>

                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 mb-8">
                      <p className="text-gray-700 leading-relaxed mb-8 text-lg">
                        {section.content}
                      </p>

                      {/* Metrics Grid */}
                      <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                          <div className="w-6 h-6 flex items-center justify-center">
                            <i className="ri-bar-chart-line text-emerald-600"></i>
                          </div>
                          <span>Key Performance Indicators</span>
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                          {section.metrics.map((metric, idx) => (
                            <div key={idx} className="flex items-start space-x-3 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                              <div className="w-3 h-3 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-sm text-gray-700 font-medium">{metric}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Charts Section */}
                      {section.charts && (
                        <div className="mt-8">
                          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                            <div className="w-5 h-5 flex items-center justify-center">
                              <i className="ri-pie-chart-line text-blue-600"></i>
                            </div>
                            <span>Data Visualizations</span>
                          </h4>
                          <div className="grid md:grid-cols-2 gap-4">
                            {section.charts.map((chart, idx) => (
                              <div key={idx} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
                                <div className="h-24 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center border border-blue-200">
                                  <span className="text-blue-700 text-sm font-medium"> 📊 {chart}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Assurance Statement */}
                <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 border border-gray-200 mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-3">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <i className="ri-verified-badge-line text-emerald-600 text-2xl"></i>
                    </div>
                    <span>Independent Assurance Statement</span>
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {getDetailedReportContent(currentPreviewStandard)?.assurance || 'This report has been subject to independent limited assurance by [Assurance Provider] in accordance with International Standard on Assurance Engagements (ISAE) 3000. The assurance provider has expressed an unqualified limited assurance conclusion that the information presented fairly represents the organization\'s sustainability performance for the reporting period.'}
                  </p>
                </div>

                {/* Next Steps */}
                {getDetailedReportContent(currentPreviewStandard)?.nextSteps && (
                  <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-8 border border-emerald-200 mb-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-3">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <i className="ri-roadmap-line text-emerald-600 text-2xl"></i>
                      </div>
                      <span>Future Commitments & Next Steps</span>
                    </h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {getDetailedReportContent(currentPreviewStandard).nextSteps.map((step, idx) => (
                        <div key={idx} className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-emerald-200">
                          <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <i className="ri-arrow-right-line text-emerald-600 text-sm"></i>
                          </div>
                          <span className="text-sm text-gray-700 font-medium">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="text-center text-gray-500 text-sm bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                  <div className="flex items-center justify-center space-x-2 mb-3">
                    <i className="ri-information-line text-yellow-600 text-xl"></i>
                    <span className="font-medium text-yellow-800 text-lg">Detailed Preview Notice</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    This is a comprehensive preview of your {getDetailedReportContent(currentPreviewStandard)?.title || 'ESG report'}. 
                    The full report will contain complete data analysis, detailed methodology, stakeholder feedback, 
                    comprehensive appendices, and additional supporting documentation based on your selected configuration.
                    All metrics shown are based on actual performance data from your monitoring systems.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t bg-gray-50 flex justify-between">
              <button
                onClick={() => setShowPreviewModal(false)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer whitespace-nowrap"
              >
                Close Preview
              </button>
              <div className="flex space-x-3">
                <Link href="/planning">
                  <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 cursor-pointer whitespace-nowrap">
                    Modify Configuration
                  </button>
                </Link>
                <button
                  onClick={() => {
                    setShowPreviewModal(false);
                    handleGenerateFullReport();
                  }}
                  className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer whitespace-nowrap"
                >
                  Generate Full Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
