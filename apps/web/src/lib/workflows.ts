export const workflows: Record<string, string[]> = {
  aegis: [
    "Triage a security alert",
    "Review the affected asset and the evidence attached to the alert.",
    "Assign the next action and record the reason for the decision.",
    "Confirm recovery and include the outcome in the incident record.",
  ],
  "forensic-nexus": [
    "Follow an evidence handover",
    "Record the source, acquisition time and custodian of a case file.",
    "Document each transfer with a timestamp and an integrity check.",
    "Export a chronological record for independent review.",
  ],
  "identity-sentinel": [
    "Review an elevated role",
    "List privileged accounts and the business owner of each entitlement.",
    "Compare current duties with the access granted and flag exceptions.",
    "Record the reviewer’s decision and the next review date.",
  ],
  cybertrace: [
    "Investigate related events",
    "Group relevant endpoint and identity events around a reported incident.",
    "Build a timeline and distinguish verified facts from hypotheses.",
    "Attach the timeline to the case with outstanding questions.",
  ],
  "nexus-os": [
    "Separate operational workspaces",
    "Map each activity to the resources it needs.",
    "Keep sensitive projects in distinct workspaces and review access boundaries.",
    "Document the approved configuration and its change history.",
  ],
  "cloud-sentinel": [
    "Check a cloud configuration change",
    "Group AWS and Azure resources by workload and owner.",
    "Compare the current configuration with the team’s approved baseline.",
    "Assign deviations and compare evidence after the change.",
  ],
};
