/**
 * Pre-defined recommended actions keyed by question_id.
 * Each entry provides 2 actions triggered when that question scores < 3.
 */
export const RECOMMENDED_ACTIONS = {
  // D1 — Assess & Bound Risks
  d1q1: [
    {
      title: 'Define autonomy classification framework',
      description:
        'Develop a taxonomy of autonomy levels (e.g. reactive, goal-directed, self-improving) and map each deployed agent to a level. Document classification criteria and review cadence.',
    },
    {
      title: 'Conduct autonomy audit of deployed agents',
      description:
        'Inventory all agents currently in production and classify each using the new framework. Flag any agents operating at higher autonomy than governance policies permit.',
    },
  ],
  d1q2: [
    {
      title: 'Complete data-sensitivity assessments',
      description:
        'For each agent, identify data categories accessed (PII, confidential, public) and document sensitivity ratings, data-flow diagrams, and any regulatory obligations.',
    },
    {
      title: 'Implement data-access logging for agents',
      description:
        'Enable audit logging on all data stores agents interact with. Ensure logs capture agent identity, timestamp, data category accessed, and action taken.',
    },
  ],
  d1q3: [
    {
      title: 'Categorise agent actions by reversibility',
      description:
        'Create a documented matrix of every action class an agent can perform, labelled as fully reversible, partially reversible, or irreversible. Assign risk ratings accordingly.',
    },
    {
      title: 'Implement extra controls for irreversible actions',
      description:
        'Add mandatory human approval gates or double-confirmation prompts before agents execute any action classified as irreversible (e.g. file deletion, financial transactions, email sends).',
    },
  ],
  d1q4: [
    {
      title: 'Create and maintain a tool/API register',
      description:
        'Build a centralised register documenting every tool and API each agent is authorised to invoke. Include purpose, access scope, data sensitivity, and approval status.',
    },
    {
      title: 'Enforce tool allowlisting at runtime',
      description:
        'Configure runtime enforcement so agents can only call tools on their approved list. Any call outside the allowlist should be blocked and trigger an alert.',
    },
  ],
  d1q5: [
    {
      title: 'Establish sandbox environments for agent testing',
      description:
        'Provision isolated environments that mirror production data and APIs. Define a mandatory sandbox testing phase for all new agents and major updates before promotion to production.',
    },
    {
      title: 'Define sandbox exit criteria and sign-off process',
      description:
        'Document the test scenarios, pass/fail thresholds, and stakeholder sign-off required before an agent can be promoted out of sandbox to production.',
    },
  ],
  d1q6: [
    {
      title: 'Assign distinct identities to all agents',
      description:
        'Provision a separate service account or identity for each agent. Avoid shared credentials. Ensure identity is included in all audit logs to enable attribution.',
    },
    {
      title: 'Apply least-privilege permissions to all agents',
      description:
        'Review current agent permissions and remove any access not strictly required for the agent\'s defined tasks. Document the principle of least privilege as a standing policy.',
    },
  ],

  // D2 — Human Accountability
  d2q1: [
    {
      title: 'Define accountability roles for each agent',
      description:
        'For each deployed agent, formally document the developer, deployer, operator, and end-user roles — naming specific individuals or teams — along with their respective responsibilities.',
    },
    {
      title: 'Publish accountability RACI matrix',
      description:
        'Create a RACI matrix covering key governance activities (deployment, monitoring, incident response, updates) for each agent and distribute to all relevant stakeholders.',
    },
  ],
  d2q2: [
    {
      title: 'Map human approval checkpoints in agent workflows',
      description:
        'Review all high-autonomy agent workflows and identify decision points where human approval should be required. Document these checkpoints with criteria for what triggers them.',
    },
    {
      title: 'Implement human-in-the-loop approval mechanisms',
      description:
        'Build or configure approval workflows (e.g. notification + confirm/reject interface) that pause agent execution until a human approves continuation for high-stakes steps.',
    },
  ],
  d2q3: [
    {
      title: 'Compile high-stakes action register',
      description:
        'Define and document the categories of actions considered high-stakes (e.g. external communications, data deletion, financial commitments). Assign risk ratings and responsible reviewers.',
    },
    {
      title: 'Write checkpoint procedures for high-stakes actions',
      description:
        'For each high-stakes action category, write step-by-step checkpoint procedures that operators must follow before approving agent execution of those actions.',
    },
  ],
  d2q4: [
    {
      title: 'Design automation bias awareness training',
      description:
        'Develop a training module covering automation bias risks, how to critically evaluate AI outputs, and when to override agent recommendations. Target all staff who interact with agents.',
    },
    {
      title: 'Schedule and track training completion',
      description:
        'Enrol all relevant staff in the training program, track completion rates, and define a refresher cadence (e.g. annually or after major agent updates).',
    },
  ],
  d2q5: [
    {
      title: 'Build operator override/pause capability',
      description:
        'Implement a mechanism allowing operators to immediately pause or cancel agent task execution without requiring developer involvement. Test that paused state is safely preserved.',
    },
    {
      title: 'Document rollback procedures for agent actions',
      description:
        'For each agent and action type, write and test rollback procedures. Ensure operators know how to initiate rollbacks and what the expected outcomes are.',
    },
  ],

  // D3 — Technical Controls
  d3q1: [
    {
      title: 'Implement programmatic tool-call guardrails',
      description:
        'Build enforcement logic outside the model layer (e.g. in an API gateway or agent orchestration layer) that validates every tool call against the agent\'s authorised tool list before execution.',
    },
    {
      title: 'Log and alert on guardrail violations',
      description:
        'Configure monitoring to detect when an agent attempts to call a blocked tool. Send real-time alerts to the security team and log all violations for audit purposes.',
    },
  ],
  d3q2: [
    {
      title: 'Add pre-execution plan validation step',
      description:
        'For multi-step agent workflows, implement a validation layer that checks the proposed plan against business rules, safety constraints, and authorisation boundaries before any action is taken.',
    },
    {
      title: 'Define constraint library for plan validation',
      description:
        'Document the full set of constraints that plan validation should check (data access limits, action type restrictions, resource thresholds) and maintain this library as a living document.',
    },
  ],
  d3q3: [
    {
      title: 'Schedule quarterly permission review cadence',
      description:
        'Establish a recurring quarterly review process for all agent permissions. Assign ownership to a specific team, define the review criteria, and create a sign-off workflow.',
    },
    {
      title: 'Right-size permissions identified in first review',
      description:
        'Conduct an immediate baseline review of all current agent permissions and remove any access that cannot be justified. Document the before/after for audit purposes.',
    },
  ],
  d3q4: [
    {
      title: 'Build output quality benchmark suite',
      description:
        'Define representative test scenarios for each agent deployment, establish expected output quality thresholds, and automate the benchmark test suite to run on each deployment.',
    },
    {
      title: 'Set quality gates in deployment pipeline',
      description:
        'Integrate benchmark test results as quality gates in the CI/CD pipeline. Prevent deployments that fail to meet accuracy thresholds without explicit override approval.',
    },
  ],
  d3q5: [
    {
      title: 'Create safety and content policy test suite',
      description:
        'Write automated tests that verify agents do not produce outputs violating safety rules, content policies, or regulatory requirements. Cover edge cases and adversarial inputs.',
    },
    {
      title: 'Run policy compliance tests on every deploy',
      description:
        'Integrate the policy compliance test suite into the deployment pipeline. Require all tests to pass before any agent update goes live.',
    },
  ],
  d3q6: [
    {
      title: 'Define gradual rollout strategy',
      description:
        'Create a staged rollout plan (e.g. 5% → 25% → 100% of traffic) for all new agent deployments. Define success criteria and rollback triggers at each stage.',
    },
    {
      title: 'Implement real-time anomaly alerting',
      description:
        'Set up monitoring dashboards and automated alerts for anomalous agent behaviour (unexpected action patterns, error rate spikes, performance degradation) during and after rollout.',
    },
  ],

  // D4 — End-User Responsibility
  d4q1: [
    {
      title: 'Design structured end-user training program',
      description:
        'Develop a role-appropriate training curriculum covering responsible agent use, limitation awareness, escalation procedures, and governance obligations for all end users.',
    },
    {
      title: 'Track and enforce training completion',
      description:
        'Implement a training management process that tracks completion across all end users. Set a deadline for initial training and define a refresher schedule.',
    },
  ],
  d4q2: [
    {
      title: 'Create capability transparency documentation',
      description:
        'For each agent, produce clear user-facing documentation describing what the agent can and cannot do, under what conditions it may make errors, and what topics are out of scope.',
    },
    {
      title: 'Display capability disclosures in the agent UI',
      description:
        'Embed capability and limitation disclosures directly in the agent interface (e.g. in onboarding, help text, or persistent UI elements) so users encounter them at point of use.',
    },
  ],
  d4q3: [
    {
      title: 'Write user escalation and query procedures',
      description:
        'Document step-by-step procedures for users to query, challenge, or escalate agent outputs they find incorrect, concerning, or harmful. Make these procedures easily discoverable.',
    },
    {
      title: 'Establish escalation channels and response SLAs',
      description:
        'Define the channels users should use for escalation (e.g. helpdesk, designated contact, in-app button) and set SLAs for response times. Test the channels work as expected.',
    },
  ],
  d4q4: [
    {
      title: 'Define over-reliance metrics and monitoring',
      description:
        'Identify measurable indicators of over-reliance (e.g. rate of unchecked agent recommendations, low override frequency, lack of human sense-checking) and instrument monitoring for them.',
    },
    {
      title: 'Create intervention process for detected over-reliance',
      description:
        'Define what action is taken when over-reliance is detected: who is notified, what retraining is triggered, and how effectiveness of interventions is measured.',
    },
  ],
  d4q5: [
    {
      title: 'Prepare governance briefing for senior stakeholders',
      description:
        'Develop a briefing package for senior stakeholders covering agentic AI risks, the governance framework in place, key metrics, and their oversight responsibilities.',
    },
    {
      title: 'Deliver and document stakeholder briefings',
      description:
        'Schedule and conduct governance briefings with all relevant senior stakeholders. Record attendance, distribute materials, and track follow-up commitments.',
    },
  ],
};
