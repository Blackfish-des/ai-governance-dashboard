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
      steps: [
        { key: 's1', title: 'Inventory all deployed agents', body: 'List every agent in production with its name, owner, primary task, and the systems it connects to.' },
        { key: 's2', title: 'Define classification criteria', body: 'Agree on 3–5 autonomy levels and the observable criteria that distinguish each level (e.g. human-in-loop required, degree of self-initiated action).' },
        { key: 's3', title: 'Draft the taxonomy document', body: 'Write the formal taxonomy and assign each deployed agent its current classification level, noting any borderline cases.' },
        { key: 's4', title: 'Obtain sign-off and publish', body: 'Circulate the draft to your AI governance lead and legal/risk team, incorporate feedback, then publish in your governance portal with a scheduled review date.' },
      ],
    },
    {
      title: 'Conduct autonomy audit of deployed agents',
      description:
        'Inventory all agents currently in production and classify each using the new framework. Flag any agents operating at higher autonomy than governance policies permit.',
      steps: [
        { key: 's1', title: 'Gather agent documentation', body: 'Collect existing specs, design docs, or runbooks for every agent in scope. Note gaps where documentation is missing.' },
        { key: 's2', title: 'Apply classification framework to each agent', body: 'Using the autonomy taxonomy, assign a classification to each agent. Document rationale for each assignment.' },
        { key: 's3', title: 'Identify policy violations', body: 'Compare each agent\'s classification against governance policies. Flag agents operating above permitted autonomy thresholds.' },
        { key: 's4', title: 'Report findings and remediation plan', body: 'Produce an audit report listing findings, risk ratings, and a prioritised remediation plan for out-of-policy agents.' },
      ],
    },
  ],
  d1q2: [
    {
      title: 'Complete data-sensitivity assessments',
      description:
        'For each agent, identify data categories accessed (PII, confidential, public) and document sensitivity ratings, data-flow diagrams, and any regulatory obligations.',
      steps: [
        { key: 's1', title: 'Map agent data flows', body: 'For each agent, document all data sources it reads from and writes to, including databases, APIs, and file stores.' },
        { key: 's2', title: 'Classify data by sensitivity', body: 'Apply your data classification scheme (e.g. public, internal, confidential, restricted/PII) to each data category the agent handles.' },
        { key: 's3', title: 'Identify regulatory obligations', body: 'Note any PDPA, GDPR, or sector-specific obligations that apply to the data each agent processes.' },
        { key: 's4', title: 'Document and review assessments', body: 'Finalise the assessment documents, have them reviewed by your data protection officer or legal team, and schedule annual updates.' },
      ],
    },
    {
      title: 'Implement data-access logging for agents',
      description:
        'Enable audit logging on all data stores agents interact with. Ensure logs capture agent identity, timestamp, data category accessed, and action taken.',
      steps: [
        { key: 's1', title: 'Identify logging gaps', body: 'Audit current logging configuration across all data stores agents access and identify where agent identity is not captured.' },
        { key: 's2', title: 'Define log schema', body: 'Specify the fields each log entry must contain: agent identity, timestamp, data category, action type (read/write/delete), and outcome.' },
        { key: 's3', title: 'Enable and configure logging', body: 'Implement or update logging on all target data stores to meet the defined schema. Test that logs are generated correctly.' },
        { key: 's4', title: 'Set up log retention and review process', body: 'Configure retention periods per regulatory requirements and establish a periodic log-review process to detect anomalies.' },
      ],
    },
  ],
  d1q3: [
    {
      title: 'Categorise agent actions by reversibility',
      description:
        'Create a documented matrix of every action class an agent can perform, labelled as fully reversible, partially reversible, or irreversible. Assign risk ratings accordingly.',
      steps: [
        { key: 's1', title: 'Enumerate all action types', body: 'List every category of action each agent can take (e.g. file read, file write, file delete, API call, email send, database update).' },
        { key: 's2', title: 'Classify by reversibility', body: 'Label each action class as fully reversible, partially reversible, or irreversible and document the rationale for each classification.' },
        { key: 's3', title: 'Assign risk ratings', body: 'Apply a risk rating (low/medium/high/critical) to each action class based on reversibility, blast radius, and regulatory sensitivity.' },
        { key: 's4', title: 'Publish and maintain the matrix', body: 'Publish the reversibility matrix in the governance portal and establish a process to update it whenever new action types are introduced.' },
      ],
    },
    {
      title: 'Implement extra controls for irreversible actions',
      description:
        'Add mandatory human approval gates or double-confirmation prompts before agents execute any action classified as irreversible (e.g. file deletion, financial transactions, email sends).',
      steps: [
        { key: 's1', title: 'List irreversible actions requiring controls', body: 'Extract all actions classified as irreversible from the reversibility matrix and prioritise by risk rating.' },
        { key: 's2', title: 'Design approval gate mechanism', body: 'Specify the approval flow: who must approve, via what channel, within what time window, and what happens on timeout.' },
        { key: 's3', title: 'Implement approval gates in agent workflows', body: 'Build or configure approval steps in the agent orchestration layer to pause execution and request human sign-off before each irreversible action.' },
        { key: 's4', title: 'Test and document controls', body: 'Run end-to-end tests confirming irreversible actions are blocked without approval, then document the control for audit purposes.' },
      ],
    },
  ],
  d1q4: [
    {
      title: 'Create and maintain a tool/API register',
      description:
        'Build a centralised register documenting every tool and API each agent is authorised to invoke. Include purpose, access scope, data sensitivity, and approval status.',
      steps: [
        { key: 's1', title: 'Enumerate all tools and APIs used', body: 'Survey all agent codebases and configurations to produce a complete list of tools and APIs currently in use.' },
        { key: 's2', title: 'Define register schema', body: 'Specify the fields the register must capture: tool name, purpose, owning team, access scope, data sensitivity, approval status, and review date.' },
        { key: 's3', title: 'Populate and validate the register', body: 'Enter all identified tools into the register, have owners validate entries, and flag any tools lacking formal approval.' },
        { key: 's4', title: 'Establish governance and update cadence', body: 'Assign register ownership, define the process for adding new tools (approval required), and schedule quarterly reviews.' },
      ],
    },
    {
      title: 'Enforce tool allowlisting at runtime',
      description:
        'Configure runtime enforcement so agents can only call tools on their approved list. Any call outside the allowlist should be blocked and trigger an alert.',
      steps: [
        { key: 's1', title: 'Define per-agent allowlists', body: 'Using the tool register, define the specific set of tools each agent is authorised to call. Document exceptions and their justification.' },
        { key: 's2', title: 'Implement enforcement layer', body: 'Build or configure an API gateway or orchestration-layer policy that validates each tool call against the agent\'s allowlist before execution.' },
        { key: 's3', title: 'Set up alerting for violations', body: 'Configure real-time alerts to the security team whenever an agent attempts to call a tool outside its allowlist. Log all attempts.' },
        { key: 's4', title: 'Test and validate enforcement', body: 'Run penetration tests and negative tests to confirm that blocked calls are rejected and alerts fire correctly.' },
      ],
    },
  ],
  d1q5: [
    {
      title: 'Establish sandbox environments for agent testing',
      description:
        'Provision isolated environments that mirror production data and APIs. Define a mandatory sandbox testing phase for all new agents and major updates before promotion to production.',
      steps: [
        { key: 's1', title: 'Define sandbox environment requirements', body: 'Specify what the sandbox must replicate from production (data shapes, API contracts, volumes) and what isolation controls are required.' },
        { key: 's2', title: 'Provision sandbox infrastructure', body: 'Build or configure isolated environments, synthetic data sets, and API mocks that match production characteristics.' },
        { key: 's3', title: 'Document mandatory sandbox phase', body: 'Write the policy requiring all new agents and major updates to complete a sandbox testing phase before production promotion.' },
        { key: 's4', title: 'Integrate sandbox gate into deployment pipeline', body: 'Add a sandbox-phase gate to the CI/CD pipeline so promotion to production requires completion and sign-off of sandbox testing.' },
      ],
    },
    {
      title: 'Define sandbox exit criteria and sign-off process',
      description:
        'Document the test scenarios, pass/fail thresholds, and stakeholder sign-off required before an agent can be promoted out of sandbox to production.',
      steps: [
        { key: 's1', title: 'Define required test scenarios', body: 'List the functional, safety, and adversarial test scenarios each agent must pass in sandbox, including edge cases.' },
        { key: 's2', title: 'Set pass/fail thresholds', body: 'Specify measurable thresholds for each scenario (e.g. accuracy ≥ 95%, zero safety violations, latency < 2 s).' },
        { key: 's3', title: 'Identify required sign-off stakeholders', body: 'Determine who must approve sandbox exit (e.g. engineering lead, product owner, AI safety reviewer) and their decision criteria.' },
        { key: 's4', title: 'Document and communicate the process', body: 'Publish the exit-criteria document, communicate it to all teams, and add it to onboarding materials for new agent projects.' },
      ],
    },
  ],
  d1q6: [
    {
      title: 'Assign distinct identities to all agents',
      description:
        'Provision a separate service account or identity for each agent. Avoid shared credentials. Ensure identity is included in all audit logs to enable attribution.',
      steps: [
        { key: 's1', title: 'Audit current identity usage', body: 'Identify all agents currently sharing credentials or using generic service accounts. Document the scope of shared-identity use.' },
        { key: 's2', title: 'Provision unique identities', body: 'Create a dedicated service account or managed identity for each agent, following your organisation\'s IAM naming conventions.' },
        { key: 's3', title: 'Migrate agents to new identities', body: 'Update agent configurations to use their new dedicated identities and decommission shared credentials.' },
        { key: 's4', title: 'Validate identity in audit logs', body: 'Confirm that all actions taken by each agent are logged with its unique identity by spot-checking audit trails.' },
      ],
    },
    {
      title: 'Apply least-privilege permissions to all agents',
      description:
        'Review current agent permissions and remove any access not strictly required for the agent\'s defined tasks. Document the principle of least privilege as a standing policy.',
      steps: [
        { key: 's1', title: 'Document required permissions per agent', body: 'For each agent, list only the permissions strictly necessary to perform its defined tasks. Consult the agent\'s owner and technical documentation.' },
        { key: 's2', title: 'Compare against current permissions', body: 'Pull current permission sets for each agent and identify any permissions that exceed the documented minimum.' },
        { key: 's3', title: 'Remove excess permissions', body: 'Revoke all permissions not in the required list. Test agent functionality after each removal to confirm no legitimate capability is broken.' },
        { key: 's4', title: 'Publish least-privilege policy', body: 'Document least privilege as a standing policy and create a process to enforce it whenever new agents are deployed or permissions are requested.' },
      ],
    },
  ],

  // D2 — Human Accountability
  d2q1: [
    {
      title: 'Define accountability roles for each agent',
      description:
        'For each deployed agent, formally document the developer, deployer, operator, and end-user roles — naming specific individuals or teams — along with their respective responsibilities.',
      steps: [
        { key: 's1', title: 'Identify all agents requiring role documentation', body: 'Compile the list of all deployed agents. Confirm scope with the AI governance lead.' },
        { key: 's2', title: 'Draft role definitions for each agent', body: 'For each agent, identify and name the developer, deployer, operator, and primary end-user role. Document their specific responsibilities.' },
        { key: 's3', title: 'Validate with named individuals and teams', body: 'Share draft role definitions with each named party for review and confirmation. Resolve any disputes over responsibility boundaries.' },
        { key: 's4', title: 'Publish and maintain role documentation', body: 'Publish the completed role documentation in the governance portal and establish an update process for when roles or personnel change.' },
      ],
    },
    {
      title: 'Publish accountability RACI matrix',
      description:
        'Create a RACI matrix covering key governance activities (deployment, monitoring, incident response, updates) for each agent and distribute to all relevant stakeholders.',
      steps: [
        { key: 's1', title: 'Define governance activities to cover', body: 'List all key activities that require clear accountability: deployment approval, monitoring, incident response, model updates, and access reviews.' },
        { key: 's2', title: 'Draft RACI assignments', body: 'For each activity and each agent, assign Responsible, Accountable, Consulted, and Informed designations to specific roles or teams.' },
        { key: 's3', title: 'Review RACI with stakeholders', body: 'Circulate the draft RACI to all named parties. Confirm assignments and resolve any gaps or overlaps in accountability.' },
        { key: 's4', title: 'Distribute and operationalise the RACI', body: 'Publish the finalised RACI, distribute it to all stakeholders, and reference it in onboarding and incident response playbooks.' },
      ],
    },
  ],
  d2q2: [
    {
      title: 'Map human approval checkpoints in agent workflows',
      description:
        'Review all high-autonomy agent workflows and identify decision points where human approval should be required. Document these checkpoints with criteria for what triggers them.',
      steps: [
        { key: 's1', title: 'Enumerate high-autonomy agent workflows', body: 'List all multi-step agent workflows that involve high-stakes or irreversible actions. Include workflow diagrams if available.' },
        { key: 's2', title: 'Identify checkpoint triggers', body: 'For each workflow, define the conditions that should trigger a human approval step (e.g. action type, data sensitivity, spend threshold).' },
        { key: 's3', title: 'Document checkpoint specifications', body: 'For each checkpoint, document: trigger condition, approver role, information presented to approver, and escalation path if no response.' },
        { key: 's4', title: 'Review and sign off checkpoint map', body: 'Present the checkpoint map to the AI governance committee or risk team for review and formal sign-off.' },
      ],
    },
    {
      title: 'Implement human-in-the-loop approval mechanisms',
      description:
        'Build or configure approval workflows (e.g. notification + confirm/reject interface) that pause agent execution until a human approves continuation for high-stakes steps.',
      steps: [
        { key: 's1', title: 'Select approval mechanism technology', body: 'Choose the implementation approach: workflow tool (e.g. Slack approval bot, ticketing system), custom UI, or orchestration framework feature.' },
        { key: 's2', title: 'Build approval notification and interface', body: 'Implement the notification that alerts approvers, the interface they use to approve or reject, and the timeout/escalation behaviour.' },
        { key: 's3', title: 'Integrate approval gates into agent workflows', body: 'Modify agent orchestration code to pause execution at defined checkpoints and await approval before continuing.' },
        { key: 's4', title: 'Test end-to-end and document', body: 'Run end-to-end tests covering approve, reject, and timeout paths. Document the mechanism for operators and approvers.' },
      ],
    },
  ],
  d2q3: [
    {
      title: 'Compile high-stakes action register',
      description:
        'Define and document the categories of actions considered high-stakes (e.g. external communications, data deletion, financial commitments). Assign risk ratings and responsible reviewers.',
      steps: [
        { key: 's1', title: 'Workshop high-stakes action categories', body: 'Run a cross-functional session with legal, risk, and operations to agree on what constitutes a high-stakes action in your context.' },
        { key: 's2', title: 'Build the register', body: 'Create a register listing each high-stakes action category with: description, examples, risk rating, data sensitivity, and regulatory relevance.' },
        { key: 's3', title: 'Assign responsible reviewers', body: 'For each category, name the role or individual responsible for reviewing agent actions of that type before execution.' },
        { key: 's4', title: 'Publish and communicate the register', body: 'Publish the register and communicate it to all agent developers and operators so controls can be implemented against it.' },
      ],
    },
    {
      title: 'Write checkpoint procedures for high-stakes actions',
      description:
        'For each high-stakes action category, write step-by-step checkpoint procedures that operators must follow before approving agent execution of those actions.',
      steps: [
        { key: 's1', title: 'Draft procedure template', body: 'Create a standard template for checkpoint procedures covering: trigger condition, information to review, decision criteria, and escalation path.' },
        { key: 's2', title: 'Write procedures for each high-stakes category', body: 'Using the template, write specific step-by-step procedures for each category in the high-stakes register.' },
        { key: 's3', title: 'Validate procedures with operators', body: 'Review draft procedures with the operators who will use them. Confirm the steps are clear, actionable, and complete.' },
        { key: 's4', title: 'Publish in runbooks and train operators', body: 'Add finalised procedures to operator runbooks and include them in operator training and onboarding.' },
      ],
    },
  ],
  d2q4: [
    {
      title: 'Design automation bias awareness training',
      description:
        'Develop a training module covering automation bias risks, how to critically evaluate AI outputs, and when to override agent recommendations. Target all staff who interact with agents.',
      steps: [
        { key: 's1', title: 'Define learning objectives and audience', body: 'Specify what staff should know and be able to do after training. Segment audience by role (operator, end-user, manager) if needed.' },
        { key: 's2', title: 'Develop training content', body: 'Create training materials covering: what automation bias is, real-world examples, critical evaluation techniques, and when/how to override agent outputs.' },
        { key: 's3', title: 'Build assessment and completion tracking', body: 'Create a short assessment to confirm understanding and set up a system to track completion rates by team.' },
        { key: 's4', title: 'Pilot and refine the module', body: 'Deliver the training to a pilot group, collect feedback, and refine the content before rolling out organisation-wide.' },
      ],
    },
    {
      title: 'Schedule and track training completion',
      description:
        'Enrol all relevant staff in the training program, track completion rates, and define a refresher cadence (e.g. annually or after major agent updates).',
      steps: [
        { key: 's1', title: 'Identify all staff requiring training', body: 'Produce a complete list of staff who interact with agents, grouped by team and role. Confirm with managers.' },
        { key: 's2', title: 'Enrol staff and set deadlines', body: 'Assign the training module to all identified staff in your LMS or training platform and set a completion deadline.' },
        { key: 's3', title: 'Monitor completion and chase non-completers', body: 'Run weekly completion reports during the enrolment period and send reminders to staff approaching the deadline.' },
        { key: 's4', title: 'Define and schedule refresher cadence', body: 'Document the refresher policy (e.g. annual mandatory refresh, triggered refresh after major agent changes) and set calendar reminders.' },
      ],
    },
  ],
  d2q5: [
    {
      title: 'Build operator override/pause capability',
      description:
        'Implement a mechanism allowing operators to immediately pause or cancel agent task execution without requiring developer involvement. Test that paused state is safely preserved.',
      steps: [
        { key: 's1', title: 'Define override/pause requirements', body: 'Specify what the override must do: scope (pause one task vs. all tasks), speed, state preservation, and who has authority to invoke it.' },
        { key: 's2', title: 'Implement pause/cancel mechanism', body: 'Build the operator-facing control (e.g. UI button, CLI command, Slack command) and the backend logic to safely halt agent execution.' },
        { key: 's3', title: 'Test state preservation and safe halt', body: 'Run tests to confirm that pausing an agent preserves state correctly, does not corrupt data, and allows safe resumption or cancellation.' },
        { key: 's4', title: 'Document and train operators', body: 'Write runbook documentation for the override capability and train all operators on when and how to use it.' },
      ],
    },
    {
      title: 'Document rollback procedures for agent actions',
      description:
        'For each agent and action type, write and test rollback procedures. Ensure operators know how to initiate rollbacks and what the expected outcomes are.',
      steps: [
        { key: 's1', title: 'Identify rollback-eligible actions', body: 'List the agent action types for which rollback is technically feasible. Note any that are irreversible and require compensating controls instead.' },
        { key: 's2', title: 'Write rollback procedures', body: 'For each eligible action, document the step-by-step rollback procedure, including tools required, commands to run, and expected outcome.' },
        { key: 's3', title: 'Test rollback procedures', body: 'Execute rollback procedures in a non-production environment to verify they work as documented. Fix any gaps found during testing.' },
        { key: 's4', title: 'Add to runbooks and train operators', body: 'Include tested rollback procedures in operator runbooks and cover them in operator training and incident response drills.' },
      ],
    },
  ],

  // D3 — Technical Controls
  d3q1: [
    {
      title: 'Implement programmatic tool-call guardrails',
      description:
        'Build enforcement logic outside the model layer (e.g. in an API gateway or agent orchestration layer) that validates every tool call against the agent\'s authorised tool list before execution.',
      steps: [
        { key: 's1', title: 'Select enforcement layer', body: 'Decide where guardrails will be enforced: API gateway, orchestration framework middleware, or a dedicated policy engine. Document the choice and rationale.' },
        { key: 's2', title: 'Implement allowlist validation', body: 'Build the validation logic that intercepts every tool call, checks it against the agent\'s authorised list, and blocks unauthorised calls.' },
        { key: 's3', title: 'Test with authorised and unauthorised calls', body: 'Write tests covering: calls on the allowlist (should pass), calls off the list (should be blocked), and edge cases like malformed calls.' },
        { key: 's4', title: 'Deploy and monitor in production', body: 'Deploy the guardrails and monitor for false positives (legitimate calls blocked) and false negatives (unauthorised calls not caught) in the first week.' },
      ],
    },
    {
      title: 'Log and alert on guardrail violations',
      description:
        'Configure monitoring to detect when an agent attempts to call a blocked tool. Send real-time alerts to the security team and log all violations for audit purposes.',
      steps: [
        { key: 's1', title: 'Define violation log schema', body: 'Specify the fields each violation log entry must contain: agent identity, attempted tool call, timestamp, action taken (blocked), and context.' },
        { key: 's2', title: 'Implement violation logging', body: 'Add logging to the guardrail enforcement layer so every blocked call is written to the centralised log store with the defined schema.' },
        { key: 's3', title: 'Configure real-time alerts', body: 'Set up alerting rules that trigger a real-time notification to the security team whenever a guardrail violation is logged.' },
        { key: 's4', title: 'Define and test alert response procedure', body: 'Write a procedure for how the security team should respond to violation alerts and test the full alert-to-response workflow.' },
      ],
    },
  ],
  d3q2: [
    {
      title: 'Add pre-execution plan validation step',
      description:
        'For multi-step agent workflows, implement a validation layer that checks the proposed plan against business rules, safety constraints, and authorisation boundaries before any action is taken.',
      steps: [
        { key: 's1', title: 'Map multi-step workflows requiring validation', body: 'Identify all agent workflows that produce a plan or action sequence before execution. List the validation points where checks should occur.' },
        { key: 's2', title: 'Define validation rules', body: 'Specify the rules the validation layer must check: data access limits, action type restrictions, resource thresholds, and policy constraints.' },
        { key: 's3', title: 'Implement the validation layer', body: 'Build the validation logic that intercepts agent plans, applies the rule set, and either approves execution or blocks and reports violations.' },
        { key: 's4', title: 'Test and integrate into pipelines', body: 'Write tests for both valid and invalid plans. Integrate the validation step into all relevant agent execution pipelines.' },
      ],
    },
    {
      title: 'Define constraint library for plan validation',
      description:
        'Document the full set of constraints that plan validation should check (data access limits, action type restrictions, resource thresholds) and maintain this library as a living document.',
      steps: [
        { key: 's1', title: 'Workshop constraint categories', body: 'Run a session with engineering, legal, and risk to identify all categories of constraint relevant to agent plan validation.' },
        { key: 's2', title: 'Draft constraint specifications', body: 'For each constraint, write a precise specification: what is being constrained, the threshold or rule, the evaluation logic, and the violation consequence.' },
        { key: 's3', title: 'Review and approve the library', body: 'Circulate the draft constraint library for review by engineering, legal, and risk. Obtain formal approval before implementing.' },
        { key: 's4', title: 'Establish maintenance and update process', body: 'Assign ownership of the library, define a review cadence, and create a process for proposing and approving new constraints.' },
      ],
    },
  ],
  d3q3: [
    {
      title: 'Schedule quarterly permission review cadence',
      description:
        'Establish a recurring quarterly review process for all agent permissions. Assign ownership to a specific team, define the review criteria, and create a sign-off workflow.',
      steps: [
        { key: 's1', title: 'Define review scope and criteria', body: 'Specify what the quarterly review must cover: all agent permissions, changes since last review, and the criteria for flagging excess access.' },
        { key: 's2', title: 'Assign review ownership', body: 'Designate the team responsible for running each quarterly review and name the approver who must sign off on findings.' },
        { key: 's3', title: 'Create review workflow and templates', body: 'Build a repeatable workflow (checklist, template report, sign-off form) that the review team can follow each quarter.' },
        { key: 's4', title: 'Schedule first review and set calendar reminders', body: 'Conduct the first review immediately, then set recurring calendar invites for subsequent quarters with all required participants.' },
      ],
    },
    {
      title: 'Right-size permissions identified in first review',
      description:
        'Conduct an immediate baseline review of all current agent permissions and remove any access that cannot be justified. Document the before/after for audit purposes.',
      steps: [
        { key: 's1', title: 'Pull current permission inventory', body: 'Export the current permission sets for all agents from your IAM system. Organise by agent and permission type.' },
        { key: 's2', title: 'Validate each permission against documented need', body: 'For each permission, confirm with the agent\'s owner whether it is strictly required. Flag any that cannot be justified.' },
        { key: 's3', title: 'Revoke unjustified permissions', body: 'Remove all flagged permissions. Test agent functionality after each revocation. Document what was removed and why.' },
        { key: 's4', title: 'Produce before/after audit record', body: 'Create a documented record of the before and after permission state for each agent, signed off by the review approver.' },
      ],
    },
  ],
  d3q4: [
    {
      title: 'Build output quality benchmark suite',
      description:
        'Define representative test scenarios for each agent deployment, establish expected output quality thresholds, and automate the benchmark test suite to run on each deployment.',
      steps: [
        { key: 's1', title: 'Define benchmark scenarios per agent', body: 'For each agent, create a set of representative input scenarios that cover the full range of expected use cases, including edge cases.' },
        { key: 's2', title: 'Establish quality thresholds', body: 'For each scenario, define the expected output and measurable quality threshold (e.g. accuracy ≥ 90%, format compliance 100%).' },
        { key: 's3', title: 'Automate the benchmark suite', body: 'Build automated tests that run each scenario, evaluate outputs against thresholds, and report pass/fail with detailed results.' },
        { key: 's4', title: 'Validate and baseline with current model', body: 'Run the suite against the current deployed model to establish a baseline, then store results as the reference for future comparisons.' },
      ],
    },
    {
      title: 'Set quality gates in deployment pipeline',
      description:
        'Integrate benchmark test results as quality gates in the CI/CD pipeline. Prevent deployments that fail to meet accuracy thresholds without explicit override approval.',
      steps: [
        { key: 's1', title: 'Define gate thresholds and override policy', body: 'Agree on the minimum benchmark scores that must be achieved for automatic deployment approval and the process for requesting an override.' },
        { key: 's2', title: 'Integrate benchmark suite into CI/CD', body: 'Add the benchmark test suite as a required CI/CD pipeline stage that runs on every build targeting production.' },
        { key: 's3', title: 'Configure pass/fail gates', body: 'Set the pipeline to block deployment automatically if any benchmark threshold is not met, and route failures to the responsible team for review.' },
        { key: 's4', title: 'Test the gate with a failing deployment', body: 'Deliberately trigger a benchmark failure to confirm the gate blocks deployment and the alert/override process works correctly.' },
      ],
    },
  ],
  d3q5: [
    {
      title: 'Create safety and content policy test suite',
      description:
        'Write automated tests that verify agents do not produce outputs violating safety rules, content policies, or regulatory requirements. Cover edge cases and adversarial inputs.',
      steps: [
        { key: 's1', title: 'Catalogue safety and policy rules', body: 'List all safety rules, content policies, and regulatory requirements that agent outputs must comply with. Reference any existing policy documentation.' },
        { key: 's2', title: 'Write test cases per rule', body: 'For each rule, create test cases covering: normal compliance, edge cases, and adversarial/jailbreak inputs designed to probe violations.' },
        { key: 's3', title: 'Automate the test suite', body: 'Build an automated test runner that executes all cases, evaluates outputs for policy compliance, and reports any violations with context.' },
        { key: 's4', title: 'Establish a process for adding new tests', body: 'Define how new test cases are added (e.g. after incidents, policy changes, or red-team findings) and assign ownership of test suite maintenance.' },
      ],
    },
    {
      title: 'Run policy compliance tests on every deploy',
      description:
        'Integrate the policy compliance test suite into the deployment pipeline. Require all tests to pass before any agent update goes live.',
      steps: [
        { key: 's1', title: 'Integrate test suite into pipeline', body: 'Add the policy compliance test suite as a required stage in the CI/CD pipeline, triggered on every build targeting any production agent.' },
        { key: 's2', title: 'Configure blocking gate on failures', body: 'Set the pipeline to block deployment if any compliance test fails. Route failures to the AI safety reviewer for investigation.' },
        { key: 's3', title: 'Define escalation for compliance failures', body: 'Write a procedure for how the team should respond to compliance test failures: who investigates, who decides on fixes, and what the approval path is.' },
        { key: 's4', title: 'Monitor test coverage over time', body: 'Track the number of test cases and policy rules covered. Set a goal to maintain coverage above a defined threshold as policies evolve.' },
      ],
    },
  ],
  d3q6: [
    {
      title: 'Define gradual rollout strategy',
      description:
        'Create a staged rollout plan (e.g. 5% → 25% → 100% of traffic) for all new agent deployments. Define success criteria and rollback triggers at each stage.',
      steps: [
        { key: 's1', title: 'Define rollout stages and traffic percentages', body: 'Specify the stages (e.g. canary at 5%, limited at 25%, full at 100%) and the dwell time at each stage before advancing.' },
        { key: 's2', title: 'Define success criteria per stage', body: 'For each stage, specify the metrics and thresholds that must be met to advance to the next stage (e.g. error rate < 1%, no safety violations).' },
        { key: 's3', title: 'Define rollback triggers', body: 'Specify the conditions that automatically or manually trigger a rollback at each stage (e.g. error rate spike, anomaly alert, negative user feedback threshold).' },
        { key: 's4', title: 'Document and embed in deployment runbook', body: 'Write up the full staged rollout strategy and add it as a required step in the deployment runbook for all new agent releases.' },
      ],
    },
    {
      title: 'Implement real-time anomaly alerting',
      description:
        'Set up monitoring dashboards and automated alerts for anomalous agent behaviour (unexpected action patterns, error rate spikes, performance degradation) during and after rollout.',
      steps: [
        { key: 's1', title: 'Define anomaly metrics and baselines', body: 'Identify the key metrics to monitor (error rate, latency, action frequency, safety violation count) and establish normal baseline ranges.' },
        { key: 's2', title: 'Build monitoring dashboards', body: 'Create real-time dashboards displaying each metric with baseline reference lines, updated at least every minute during rollouts.' },
        { key: 's3', title: 'Configure automated alert rules', body: 'Set up alert rules that fire when metrics exceed anomaly thresholds. Route alerts to on-call engineers with context and a link to the runbook.' },
        { key: 's4', title: 'Test alerting end-to-end', body: 'Inject synthetic anomalies to confirm that alerts fire within the required time, reach the right recipients, and include actionable information.' },
      ],
    },
  ],

  // D4 — End-User Responsibility
  d4q1: [
    {
      title: 'Design structured end-user training program',
      description:
        'Develop a role-appropriate training curriculum covering responsible agent use, limitation awareness, escalation procedures, and governance obligations for all end users.',
      steps: [
        { key: 's1', title: 'Define training requirements by role', body: 'Identify all end-user roles that interact with agents and define the specific knowledge and behaviours each role must acquire from training.' },
        { key: 's2', title: 'Develop training curriculum', body: 'Create a curriculum covering: responsible use principles, agent limitations and failure modes, escalation procedures, and governance obligations.' },
        { key: 's3', title: 'Build training materials and assessments', body: 'Develop learning materials (slides, videos, worked examples) and a post-training assessment to verify understanding.' },
        { key: 's4', title: 'Pilot and validate the program', body: 'Run the training with a pilot cohort, collect feedback, measure assessment pass rates, and revise materials before full rollout.' },
      ],
    },
    {
      title: 'Track and enforce training completion',
      description:
        'Implement a training management process that tracks completion across all end users. Set a deadline for initial training and define a refresher schedule.',
      steps: [
        { key: 's1', title: 'Enrol all end users in the training system', body: 'Add all identified end users to the LMS or training tracking system. Confirm enrolment with managers.' },
        { key: 's2', title: 'Set completion deadlines', body: 'Define and communicate a deadline for all end users to complete initial training. Obtain manager commitment to enforce it.' },
        { key: 's3', title: 'Monitor completion and escalate non-completion', body: 'Run regular completion reports. Escalate persistent non-completion to line managers and, if needed, to HR.' },
        { key: 's4', title: 'Define and implement refresher schedule', body: 'Set a refresher cadence (e.g. annual, or triggered by major agent updates) and automate re-enrolment in the training system.' },
      ],
    },
  ],
  d4q2: [
    {
      title: 'Create capability transparency documentation',
      description:
        'For each agent, produce clear user-facing documentation describing what the agent can and cannot do, under what conditions it may make errors, and what topics are out of scope.',
      steps: [
        { key: 's1', title: 'Define documentation scope per agent', body: 'For each agent, list the capabilities, known limitations, common error conditions, and out-of-scope topics to be documented.' },
        { key: 's2', title: 'Draft user-facing documentation', body: 'Write plain-language documentation for each agent covering capabilities, limitations, and guidance on what not to rely on the agent for.' },
        { key: 's3', title: 'Review with subject-matter experts', body: 'Have the agent\'s developer and a sample of end users review the draft documentation for accuracy and clarity.' },
        { key: 's4', title: 'Publish and keep documentation current', body: 'Publish documentation in an easily accessible location and define a process to update it whenever the agent\'s capabilities or limitations change.' },
      ],
    },
    {
      title: 'Display capability disclosures in the agent UI',
      description:
        'Embed capability and limitation disclosures directly in the agent interface (e.g. in onboarding, help text, or persistent UI elements) so users encounter them at point of use.',
      steps: [
        { key: 's1', title: 'Identify key disclosure content', body: 'Determine the most critical capability and limitation information that must be visible at point of use, based on user research or common misuse patterns.' },
        { key: 's2', title: 'Design disclosure UI elements', body: 'Design the UI elements that will carry disclosures: onboarding screens, persistent info panels, tooltip text, or inline warnings for high-risk queries.' },
        { key: 's3', title: 'Implement disclosures in the interface', body: 'Build and deploy the UI disclosure elements. Ensure they are visible without being dismissed too easily or obstructing normal use.' },
        { key: 's4', title: 'Test with users and iterate', body: 'Observe users interacting with the disclosures. Confirm they are noticed and understood. Adjust placement or wording based on findings.' },
      ],
    },
  ],
  d4q3: [
    {
      title: 'Write user escalation and query procedures',
      description:
        'Document step-by-step procedures for users to query, challenge, or escalate agent outputs they find incorrect, concerning, or harmful. Make these procedures easily discoverable.',
      steps: [
        { key: 's1', title: 'Define escalation scenarios', body: 'List the types of situations users should escalate: factual errors, harmful outputs, unexplained decisions, and outputs that conflict with regulations.' },
        { key: 's2', title: 'Write step-by-step escalation procedures', body: 'For each scenario, write a clear step-by-step procedure the user should follow, including who to contact and what information to include.' },
        { key: 's3', title: 'Make procedures discoverable', body: 'Embed links to procedures in the agent UI, help documentation, and onboarding materials. Test that users can find them within 30 seconds.' },
        { key: 's4', title: 'Test procedures end-to-end', body: 'Walk through each procedure yourself, confirm the contacts and channels work, and verify that an escalation reaches the right team.' },
      ],
    },
    {
      title: 'Establish escalation channels and response SLAs',
      description:
        'Define the channels users should use for escalation (e.g. helpdesk, designated contact, in-app button) and set SLAs for response times. Test the channels work as expected.',
      steps: [
        { key: 's1', title: 'Define and configure escalation channels', body: 'Choose and set up the escalation channels: helpdesk queue, dedicated email, in-app feedback button. Ensure they route to the right team.' },
        { key: 's2', title: 'Set response SLAs', body: 'Define response time SLAs by severity (e.g. harmful output: 2 hours; factual error: 24 hours; general query: 5 business days).' },
        { key: 's3', title: 'Document SLAs and communicate to users', body: 'Publish the SLAs in user-facing documentation so users know what response time to expect when they escalate.' },
        { key: 's4', title: 'Test channels and measure SLA compliance', body: 'Submit test escalations through each channel and confirm they reach the right team within SLA. Set up monitoring for ongoing SLA compliance.' },
      ],
    },
  ],
  d4q4: [
    {
      title: 'Define over-reliance metrics and monitoring',
      description:
        'Identify measurable indicators of over-reliance (e.g. rate of unchecked agent recommendations, low override frequency, lack of human sense-checking) and instrument monitoring for them.',
      steps: [
        { key: 's1', title: 'Identify over-reliance indicators', body: 'Workshop with user researchers and operators to define measurable behaviours that indicate over-reliance (e.g. override rate, time-to-accept, query volume without verification).' },
        { key: 's2', title: 'Instrument metric collection', body: 'Add telemetry to the agent interface and backend to capture the defined indicators for each user session.' },
        { key: 's3', title: 'Build monitoring dashboards', body: 'Create dashboards displaying over-reliance metrics by team, role, and time period. Set thresholds for what constitutes a concerning level.' },
        { key: 's4', title: 'Establish baseline and alert thresholds', body: 'Run the monitoring for 4 weeks to establish baselines, then set alert thresholds for deviations that warrant intervention.' },
      ],
    },
    {
      title: 'Create intervention process for detected over-reliance',
      description:
        'Define what action is taken when over-reliance is detected: who is notified, what retraining is triggered, and how effectiveness of interventions is measured.',
      steps: [
        { key: 's1', title: 'Define intervention levels', body: 'Map alert severity levels (warning, moderate, severe) to specific intervention types: automated nudge, manager notification, mandatory retraining.' },
        { key: 's2', title: 'Write intervention procedures', body: 'For each intervention level, write a step-by-step procedure including who is notified, what action is taken, and what the expected outcome is.' },
        { key: 's3', title: 'Implement automated nudges and notifications', body: 'Build the automated interventions: in-product prompts encouraging critical evaluation, and notification emails to managers for moderate/severe cases.' },
        { key: 's4', title: 'Define effectiveness measurement', body: 'Specify how you will measure whether interventions are working (e.g. improvement in override rate within 30 days) and set up measurement tracking.' },
      ],
    },
  ],
  d4q5: [
    {
      title: 'Prepare governance briefing for senior stakeholders',
      description:
        'Develop a briefing package for senior stakeholders covering agentic AI risks, the governance framework in place, key metrics, and their oversight responsibilities.',
      steps: [
        { key: 's1', title: 'Identify stakeholders and their information needs', body: 'List all senior stakeholders who require briefing. Determine what each needs to understand to fulfil their oversight responsibilities.' },
        { key: 's2', title: 'Draft briefing materials', body: 'Create a briefing deck and/or report covering: key agentic AI risks, governance framework summary, current metrics (safety incidents, training completion, permission reviews), and stakeholder responsibilities.' },
        { key: 's3', title: 'Review with AI governance lead', body: 'Review draft materials with the AI governance lead for accuracy, completeness, and appropriate framing for a senior audience.' },
        { key: 's4', title: 'Prepare Q&A and supporting materials', body: 'Anticipate likely questions from senior stakeholders and prepare concise answers. Assemble supporting reference documents for deep-dives.' },
      ],
    },
    {
      title: 'Deliver and document stakeholder briefings',
      description:
        'Schedule and conduct governance briefings with all relevant senior stakeholders. Record attendance, distribute materials, and track follow-up commitments.',
      steps: [
        { key: 's1', title: 'Schedule briefing sessions', body: 'Book briefing sessions with all identified stakeholders. Allow time for Q&A. Consider grouping by function for efficiency.' },
        { key: 's2', title: 'Deliver briefings', body: 'Conduct each briefing session, presenting the materials clearly. Note questions and follow-up commitments raised during the session.' },
        { key: 's3', title: 'Distribute materials and record attendance', body: 'After each session, send the briefing materials to all attendees and record who attended in the governance log.' },
        { key: 's4', title: 'Track and close follow-up commitments', body: 'Log all follow-up actions agreed during briefings, assign owners and due dates, and track completion to closure.' },
      ],
    },
  ],
};
