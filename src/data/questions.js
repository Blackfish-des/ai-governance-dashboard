export const DIMENSIONS = [
  {
    num: 1,
    key: 'd1',
    label: 'Assess & Bound Risks',
    shortLabel: 'Risk Bounding',
    color: '#6366F1',
    tailwind: 'indigo',
  },
  {
    num: 2,
    key: 'd2',
    label: 'Human Accountability',
    shortLabel: 'Accountability',
    color: '#0EA5E9',
    tailwind: 'sky',
  },
  {
    num: 3,
    key: 'd3',
    label: 'Technical Controls',
    shortLabel: 'Tech Controls',
    color: '#10B981',
    tailwind: 'emerald',
  },
  {
    num: 4,
    key: 'd4',
    label: 'End-User Responsibility',
    shortLabel: 'User Responsibility',
    color: '#F59E0B',
    tailwind: 'amber',
  },
];

export const QUESTIONS = {
  1: [
    {
      id: 'd1q1',
      text: 'Autonomy classification: Has each deployed agent been formally classified by its level of autonomy?',
    },
    {
      id: 'd1q2',
      text: 'Sensitive data access: Has a data-sensitivity assessment been completed for each agent?',
    },
    {
      id: 'd1q3',
      text: 'Reversibility: Are agent actions categorised by reversibility, with extra controls on irreversible ones?',
    },
    {
      id: 'd1q4',
      text: 'Tool register: Is there a documented register of every tool/API each agent is authorised to invoke?',
    },
    {
      id: 'd1q5',
      text: 'Sandbox environments: Are agents tested in sandboxed environments before production deployment?',
    },
    {
      id: 'd1q6',
      text: 'Identity & permissions: Does each agent have a distinct identity with least-privilege permissions?',
    },
  ],
  2: [
    {
      id: 'd2q1',
      text: 'Role definition: Are developer/deployer/operator/end-user roles formally defined for each agent?',
    },
    {
      id: 'd2q2',
      text: 'Human-in-the-loop: Are explicit human approval steps built into high-autonomy agent workflows?',
    },
    {
      id: 'd2q3',
      text: 'High-stakes checkpoints: Is there a documented list of high-stakes action categories with checkpoint procedures?',
    },
    {
      id: 'd2q4',
      text: 'Automation bias training: Are staff trained to critically evaluate agent outputs?',
    },
    {
      id: 'd2q5',
      text: 'Override/intercept: Can operators pause or roll back agent actions without developer intervention?',
    },
  ],
  3: [
    {
      id: 'd3q1',
      text: 'Tool guardrails: Are programmatic guardrails enforcing tool-call policy outside the model?',
    },
    {
      id: 'd3q2',
      text: 'Plan validation: Is there a validation step checking multi-step plans against constraints before execution?',
    },
    {
      id: 'd3q3',
      text: 'Least-privilege reviews: Are agent permissions reviewed and right-sized at least quarterly?',
    },
    {
      id: 'd3q4',
      text: 'Output quality testing: Is there a benchmark test suite measuring agent output accuracy per deployment?',
    },
    {
      id: 'd3q5',
      text: 'Policy compliance testing: Are automated tests run to verify agents comply with safety/content policies?',
    },
    {
      id: 'd3q6',
      text: 'Gradual rollout + monitoring: Are agents rolled out incrementally with real-time anomaly alerting?',
    },
  ],
  4: [
    {
      id: 'd4q1',
      text: 'User training: Have structured training programs been delivered to all end users?',
    },
    {
      id: 'd4q2',
      text: 'Capability transparency: Are users clearly informed about what each agent can/cannot do?',
    },
    {
      id: 'd4q3',
      text: 'Oversight procedures: Do users have documented procedures for querying or escalating agent outputs?',
    },
    {
      id: 'd4q4',
      text: 'Over-reliance monitoring: Does the org monitor for over-reliance patterns and act on them?',
    },
    {
      id: 'd4q5',
      text: 'Stakeholder education: Have senior stakeholders received governance-level briefings on agentic AI?',
    },
  ],
};

export function getDimension(num) {
  return DIMENSIONS.find((d) => d.num === num);
}
