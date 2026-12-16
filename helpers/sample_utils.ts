import type {ExecutionContext} from '../api';
import type {Formula} from '../api';
import type {PackDefinition} from '../types';
import type {PackFormatMetadata} from '../compiled_types';
import type {PackMetadata} from '../compiled_types';
import type {PackSyncTable} from '../compiled_types';
import type {ParameterValidationResult} from '../api';
import {collectFormulaResources} from './metadata';
import {compileMetadataFormulaMetadata} from './metadata';
import {stripAuthoringUi} from './metadata';
import {stripNamedPropertyOptionsUi} from './metadata';
import {wrapMetadataFunction} from '../api';

// Used to avoid needing promises when exporting fake `PackMetadata`s.
export interface FakePackDefinition extends Omit<PackDefinition, 'formulas'> {
  formulas?: Formula[];
}

export function fakeDefinitionToDefinition(def: FakePackDefinition): PackDefinition {
  return def;
}

export function fakeDefinitionToMetadata(def: FakePackDefinition): PackMetadata {
  const {
    formulas: originalFormulas,
    defaultAuthentication: originalDefaultAuthentication,
    formats: originalFormats,
    syncTables: originalSyncTables,
    ...packMetadata
  } = def;
  const formulas = originalFormulas!.map(formula => {
    const {execute, validateParameters, ui, ...formulaMetadata} = formula;
    return {
      ...formulaMetadata,
      ...(ui && {ui: {resourceKey: ui.resource.name}}),
      validateParameters: compileMetadataFormulaMetadata<ExecutionContext, ParameterValidationResult>(
        wrapMetadataFunction<ExecutionContext, ParameterValidationResult>(validateParameters),
      ),
    };
  });
  const resources = collectFormulaResources(originalFormulas ?? []).map(({name, mimeType}) => ({key: name, mimeType}));

  const formats: PackFormatMetadata[] = [];
  for (const {matchers, ...format} of originalFormats || []) {
    formats.push({...format, matchers: (matchers || []).map(m => m.toString())});
  }

  let defaultAuthentication: PackMetadata['defaultAuthentication'] = originalDefaultAuthentication;
  if (
    originalDefaultAuthentication &&
    'getConnectionName' in originalDefaultAuthentication &&
    originalDefaultAuthentication.getConnectionName
  ) {
    const {execute, ...connNameFormula} = originalDefaultAuthentication.getConnectionName;
    defaultAuthentication = {
      ...originalDefaultAuthentication,
      getConnectionName: {...connNameFormula},
    };
  }
  const syncTables: PackSyncTable[] = [];
  for (const syncTable of originalSyncTables || []) {
    const {getter, getSchema, namedPropertyOptions, ...others} = syncTable;
    const {execute, executeUpdate, validateParameters, ...otherGetter} = getter;
    const validateParametersAsFormula = wrapMetadataFunction(validateParameters);
    const dynamicPropertyOptions =
      'propertyOptions' in others && others.propertyOptions ? stripAuthoringUi(others.propertyOptions) : undefined;
    syncTables.push({
      getter: {
        ...otherGetter,
        validateParameters: compileMetadataFormulaMetadata(validateParametersAsFormula),
      },
      getSchema,
      ...others,
      ...(namedPropertyOptions && {namedPropertyOptions: stripNamedPropertyOptionsUi(namedPropertyOptions)}),
      ...(dynamicPropertyOptions && {propertyOptions: dynamicPropertyOptions}),
    });
  }
  return {
    formulas,
    formats,
    syncTables,
    ...(defaultAuthentication && {defaultAuthentication}),
    ...packMetadata,
    ...(resources.length && {resources}),
  };
}
