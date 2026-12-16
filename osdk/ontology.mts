import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objStudioProposal = defineObject({
  apiName: "StudioProposal",
  displayName: "Studio Proposal",
  pluralDisplayName: "Studio Proposals",
  description: "A build or deploy action proposed by the studio actor and awaiting governor approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalTitle: str(),
    proposalType: str(),
    submittedAt: ts(),
    governorApproved: bool(),
    riskScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDevStudioGovernor = defineObject({
  apiName: "DevStudioGovernor",
  displayName: "Dev Studio Governor",
  pluralDisplayName: "Dev Studio Governors",
  description: "The independent governance actor that gates all build and deploy proposals for the studio.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    policyVersion: str(),
    lastAuditAt: ts(),
    isActive: bool(),
    approvalThreshold: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalRobotTask = defineObject({
  apiName: "PhysicalRobotTask",
  displayName: "Physical Robot Task",
  pluralDisplayName: "Physical Robot Tasks",
  description: "A task assigned to the physical-office robot for hardware test-rig setup or workspace checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    taskCategory: str(),
    scheduledAt: ts(),
    completedAt: ts(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the studio's audit ledger capturing governance decisions and actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    recordedAt: ts(),
    actorId: str(),
    outcome: str(),
    evidenceHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStudioIdentity = defineObject({
  apiName: "StudioIdentity",
  displayName: "Studio Identity",
  pluralDisplayName: "Studio Identitys",
  description: "The identity record for the independent software developer operating the studio.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    iscoCode: str(),
    registeredAt: ts(),
    verified: bool(),
    licenseTier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildArtifact = defineObject({
  apiName: "BuildArtifact",
  displayName: "Build Artifact",
  pluralDisplayName: "Build Artifacts",
  description: "A compiled or packaged build artifact produced by the studio's delivery pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    artifactVersion: str(),
    builtAt: ts(),
    buildDurationMs: int(),
    isDeployable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernorReviewsProposal = defineLink({
  apiName: "governorReviewsProposal",
  one: {
    object: objDevStudioGovernor,
    metadata: {
      apiName: "reviewedProposals",
      displayName: "reviewedProposals",
      pluralDisplayName: "reviewedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudioProposal,
    metadata: {
      apiName: "reviewingGovernor",
      displayName: "reviewingGovernor",
      pluralDisplayName: "reviewingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalProducesArtifact = defineLink({
  apiName: "proposalProducesArtifact",
  one: {
    object: objStudioProposal,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildArtifact,
    metadata: {
      apiName: "producingProposal",
      displayName: "producingProposal",
      pluralDisplayName: "producingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotTaskAssignedToProposal = defineLink({
  apiName: "robotTaskAssignedToProposal",
  one: {
    object: objPhysicalRobotTask,
    metadata: {
      apiName: "relatedProposals",
      displayName: "relatedProposals",
      pluralDisplayName: "relatedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudioProposal,
    metadata: {
      apiName: "assignedTask",
      displayName: "assignedTask",
      pluralDisplayName: "assignedTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsAction = defineLink({
  apiName: "auditEntryRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedProposals",
      displayName: "recordedProposals",
      pluralDisplayName: "recordedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudioProposal,
    metadata: {
      apiName: "recordingEntry",
      displayName: "recordingEntry",
      pluralDisplayName: "recordingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityOperatesStudio = defineLink({
  apiName: "identityOperatesStudio",
  one: {
    object: objStudioIdentity,
    metadata: {
      apiName: "governedStudio",
      displayName: "governedStudio",
      pluralDisplayName: "governedStudio",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDevStudioGovernor,
    metadata: {
      apiName: "operatingIdentity",
      displayName: "operatingIdentity",
      pluralDisplayName: "operatingIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitBuildProposal = defineCreateObjectAction({
  objectType: objStudioProposal,
  apiName: "submit-build-proposal",
  displayName: "Submit Build Proposal",
  description: "Creates a new build proposal for governor review, capturing the proposed change and risk assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalTitle: reqStr(),
    proposalType: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objDevStudioGovernor,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Records a governor approval decision against a pending proposal, updating the approval threshold evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    policyVersion: reqStr(),
    lastAuditAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignRobotTask = defineCreateObjectAction({
  objectType: objPhysicalRobotTask,
  apiName: "assign-robot-task",
  displayName: "Assign Robot Task",
  description: "Assigns a physical robot to a hardware test-rig setup or workspace check task linked to a proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    taskCategory: reqStr(),
    scheduledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable entry to the audit ledger capturing a governance action and its outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    recordedAt: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterStudioIdentity = defineCreateObjectAction({
  objectType: objStudioIdentity,
  apiName: "register-studio-identity",
  displayName: "Register Studio Identity",
  description: "Registers or updates the independent developer's identity record with ISCO-08 occupation code 2512.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    iscoCode: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteBuildArtifact = defineCreateObjectAction({
  objectType: objBuildArtifact,
  apiName: "promote-build-artifact",
  displayName: "Promote Build Artifact",
  description: "Marks a build artifact as deployable after successful governor approval and audit recording.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    artifactVersion: reqStr(),
    builtAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
