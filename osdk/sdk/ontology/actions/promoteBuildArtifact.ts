import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteBuildArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactName: {
      displayName: 'ArtifactName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    artifactVersion: {
      displayName: 'ArtifactVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildDurationMs: {
      displayName: 'BuildDurationMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    builtAt: {
      displayName: 'BuiltAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDeployable: {
      displayName: 'IsDeployable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a build artifact as deployable after successful governor approval and audit recording.
   */
  export interface Params {
    readonly artifactName: ActionParam.PrimitiveType<'string'>;

    readonly artifactVersion: ActionParam.PrimitiveType<'string'>;

    readonly buildDurationMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly builtAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a build artifact as deployable after successful governor approval and audit recording.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteBuildArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteBuildArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a build artifact as deployable after successful governor approval and audit recording.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactName
 * @param {ActionParam.PrimitiveType<"string">} artifactVersion
 * @param {ActionParam.PrimitiveType<"integer">} [buildDurationMs]
 * @param {ActionParam.PrimitiveType<"timestamp">} builtAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteBuildArtifact extends ActionDefinition<promoteBuildArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteBuildArtifact';
    description: 'Marks a build artifact as deployable after successful governor approval and audit recording.';
    displayName: 'Promote Build Artifact';
    modifiedEntities: {
      BuildArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteBuildArtifact.ParamsDefinition;
    rid: 'ri.action.promote-build-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-build-artifact';

    signatures: promoteBuildArtifact.Signatures;
  };
  apiName: 'promoteBuildArtifact';
  type: 'action';
  unsanitizedApiName: 'promote-build-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteBuildArtifact: promoteBuildArtifact = {
  apiName: 'promoteBuildArtifact',
  type: 'action',
  unsanitizedApiName: 'promote-build-artifact',
  osdkMetadata: $osdkMetadata,
};
