import { Extension as FHIRExtension } from 'fhir/r4b';
import {
    FCEQuestionnaireItem,
    FCEQuestionnaireItemAnswerOptionsToggleExpressionOption,
    FCETranslation,
} from '../fce.types';

export enum ExtensionIdentifier {
    Hidden = 'http://hl7.org/fhir/StructureDefinition/questionnaire-hidden',
    ItemControl = 'http://hl7.org/fhir/StructureDefinition/questionnaire-itemControl',
    SliderStepValue = 'http://hl7.org/fhir/StructureDefinition/questionnaire-sliderStepValue',
    Unit = 'http://hl7.org/fhir/StructureDefinition/questionnaire-unit',
    UnitOption = 'http://hl7.org/fhir/StructureDefinition/questionnaire-unitOption',
    ReferenceResource = 'http://hl7.org/fhir/StructureDefinition/questionnaire-referenceResource',
    EntryFormat = 'http://hl7.org/fhir/StructureDefinition/entryFormat',
    ColumnSize = 'http://aidbox.io/questionnaire-itemColumnSize',
    ItemMedia = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-itemMedia',
    Regex = 'http://hl7.org/fhir/StructureDefinition/regex',
    ObservationExtract = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-observationExtract',
    ObservationLinkPeriod = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-observationLinkPeriod',
    MinValue = 'http://hl7.org/fhir/StructureDefinition/minValue',
    MaxValue = 'http://hl7.org/fhir/StructureDefinition/maxValue',
    MinQuantity = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-minQuantity',
    MaxQuantity = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-maxQuantity',
    ShowOrdinalValue = 'http://aidbox.io/questionnaire-showOrdinalValue',
    PreferredTerminologyServerSDC = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-preferredTerminologyServer',
    PreferredTerminologyServer = 'http://hl7.org/fhir/StructureDefinition/preferredTerminologyServer',
    OpenLabel = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-openLabel',
    BackgroundImage = 'http://aidbox.io/questionnaire-backgroundImage',
    Language = 'http://hl7.org/fhir/StructureDefinition/language',
    ChoiceOrientation = 'http://hl7.org/fhir/StructureDefinition/questionnaire-choiceOrientation',
    InlineChoiceDirection = 'https://emr-core.beda.software/StructureDefinition/inline-choice-direction',
    ChoiceColumns = 'http://aidbox.io/fhir/StructureDefinition/questionnaire-choiceColumns',

    ItemPopulationContext = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-itemPopulationContext',
    ItemConstraint = 'http://hl7.org/fhir/StructureDefinition/questionnaire-constraint',
    AnswerOptionsToggleExpression = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-answerOptionsToggleExpression',
    InitialExpression = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-initialExpression',
    ChoiceColumn = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-choiceColumn',
    CalculatedExpression = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-calculatedExpression',
    EnableWhenExpression = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-enableWhenExpression',
    AnswerExpression = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-answerExpression',
    CandidateExpression = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-candidateExpression',
    CqfExpression = 'http://hl7.org/fhir/StructureDefinition/cqf-expression',
    Variable = 'http://hl7.org/fhir/StructureDefinition/variable',
    MimeType = 'http://hl7.org/fhir/StructureDefinition/mimeType',

    AdjustLastToRight = 'https://emr-core.beda.software/StructureDefinition/adjust-last-to-right',
    SliderStart = 'https://emr-core.beda.software/StructureDefinition/slider-start',
    SliderStop = 'https://emr-core.beda.software/StructureDefinition/slider-stop',
    HelpText = 'https://emr-core.beda.software/StructureDefinition/help-text',
    StopLabel = 'https://emr-core.beda.software/StructureDefinition/slider-stop-label',
    Macro = 'https://emr-core.beda.software/StructureDefinition/macro',
    RowsNumber = 'https://emr-core.beda.software/StructureDefinition/rows-number',
    ColsNumber = 'https://emr-core.beda.software/StructureDefinition/cols-number',
    SubQuestionnaire = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-subQuestionnaire',
    MinOccurs = 'http://hl7.org/fhir/StructureDefinition/questionnaire-minOccurs',
    MaxOccurs = 'http://hl7.org/fhir/StructureDefinition/questionnaire-maxOccurs',

    EnableChart = 'https://emr-core.beda.software/StructureDefinition/enableChart',
    EnableFiltering = 'https://emr-core.beda.software/StructureDefinition/enableFiltering',
    EnableSort = 'https://emr-core.beda.software/StructureDefinition/enableSort',
    DefaultSort = 'https://emr-core.beda.software/StructureDefinition/defaultSort',
    MDEditorFeature = 'https://emr-core.beda.software/StructureDefinition/mdEditorFeature',
    ChartYAxisRange = 'https://emr-core.beda.software/StructureDefinition/chartYAxisRange',
    ChartHighlight = 'https://emr-core.beda.software/StructureDefinition/chartHighlight',
    ColumnWidth = 'http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-width',
    Translation = 'http://hl7.org/fhir/StructureDefinition/translation',
}

export type ExtensionTransformer = {
    [key in ExtensionIdentifier]:
        | {
              transform: {
                  fromExtensions: (extensions: FHIRExtension[]) => Partial<FCEQuestionnaireItem> | undefined;
                  toExtensions: (item: FCEQuestionnaireItem) => FHIRExtension[];
              };
          }
        | {
              path: {
                  extension: keyof FHIRExtension;
                  questionnaire: keyof FCEQuestionnaireItem;
                  isCollection?: boolean;
              };
          };
};

export const extensionTransformers: ExtensionTransformer = {
    [ExtensionIdentifier.Hidden]: {
        path: { extension: 'valueBoolean', questionnaire: 'hidden' },
    },
    [ExtensionIdentifier.ItemControl]: {
        path: { extension: 'valueCodeableConcept', questionnaire: 'itemControl' },
    },
    [ExtensionIdentifier.SliderStepValue]: {
        path: { extension: 'valueInteger', questionnaire: 'sliderStepValue' },
    },
    [ExtensionIdentifier.EntryFormat]: {
        path: { extension: 'valueString', questionnaire: 'entryFormat' },
    },
    [ExtensionIdentifier.Unit]: {
        path: { extension: 'valueCoding', questionnaire: 'unit' },
    },
    [ExtensionIdentifier.UnitOption]: {
        path: { extension: 'valueCoding', questionnaire: 'unitOption', isCollection: true },
    },
    [ExtensionIdentifier.RowsNumber]: {
        path: { extension: 'valueInteger', questionnaire: 'rowsNumber' },
    },
    [ExtensionIdentifier.ColsNumber]: {
        path: { extension: 'valueInteger', questionnaire: 'colsNumber' },
    },
    [ExtensionIdentifier.SubQuestionnaire]: {
        path: { extension: 'valueCanonical', questionnaire: 'subQuestionnaire' },
    },
    [ExtensionIdentifier.ReferenceResource]: {
        transform: {
            fromExtensions: (extensions) => {
                if (extensions[0]!.valueCode) {
                    return { referenceResource: [extensions[0]!.valueCode] };
                } else {
                    return {};
                }
            },
            toExtensions: (item) => {
                if (item.referenceResource?.length) {
                    return [
                        {
                            url: ExtensionIdentifier.ReferenceResource,
                            valueCode: item.referenceResource[0],
                        },
                    ];
                }

                return [];
            },
        },
    },
    [ExtensionIdentifier.ColumnSize]: {
        path: { extension: 'valueInteger', questionnaire: 'columnSize' },
    },
    [ExtensionIdentifier.ItemMedia]: {
        path: { extension: 'valueAttachment', questionnaire: 'itemMedia' },
    },
    [ExtensionIdentifier.Regex]: {
        path: { extension: 'valueString', questionnaire: 'regex' },
    },
    [ExtensionIdentifier.ObservationExtract]: {
        path: { extension: 'valueBoolean', questionnaire: 'observationExtract' },
    },
    [ExtensionIdentifier.ObservationLinkPeriod]: {
        path: { extension: 'valueDuration', questionnaire: 'observationLinkPeriod' },
    },
    [ExtensionIdentifier.MinValue]: {
        transform: {
            fromExtensions: (extensions) => ({ minValue: extensions[0]! }),
            toExtensions: (item) => (item.minValue ? [item.minValue] : []),
        },
    },
    [ExtensionIdentifier.MaxValue]: {
        transform: {
            fromExtensions: (extensions) => ({ maxValue: extensions[0]! }),
            toExtensions: (item) => (item.maxValue ? [item.maxValue] : []),
        },
    },
    [ExtensionIdentifier.MinQuantity]: {
        transform: {
            fromExtensions: (extensions) => ({ minQuantity: extensions[0]! }),
            toExtensions: (item) => (item.minQuantity ? [item.minQuantity] : []),
        },
    },
    [ExtensionIdentifier.MaxQuantity]: {
        transform: {
            fromExtensions: (extensions) => ({ maxQuantity: extensions[0]! }),
            toExtensions: (item) => (item.maxQuantity ? [item.maxQuantity] : []),
        },
    },
    [ExtensionIdentifier.ShowOrdinalValue]: {
        path: { extension: 'valueBoolean', questionnaire: 'showOrdinalValue' },
    },
    [ExtensionIdentifier.PreferredTerminologyServerSDC]: {
        path: { extension: 'valueUrl', questionnaire: 'preferredTerminologyServer' },
    },
    [ExtensionIdentifier.PreferredTerminologyServer]: {
        path: { extension: 'valueUrl', questionnaire: 'preferredTerminologyServer' },
    },
    [ExtensionIdentifier.OpenLabel]: {
        path: { extension: 'valueString', questionnaire: 'openLabel' },
    },
    [ExtensionIdentifier.BackgroundImage]: {
        path: { extension: 'valueAttachment', questionnaire: 'backgroundImage' },
    },
    [ExtensionIdentifier.Language]: {
        path: { extension: 'valueCoding', questionnaire: 'language' },
    },
    [ExtensionIdentifier.ChoiceOrientation]: {
        path: { extension: 'valueCode', questionnaire: 'choiceOrientation' },
    },
    [ExtensionIdentifier.InlineChoiceDirection]: {
        path: { extension: 'valueString', questionnaire: 'choiceOrientation' },
    },
    [ExtensionIdentifier.ChoiceColumns]: {
        path: { extension: 'valueInteger', questionnaire: 'choiceColumns' },
    },
    [ExtensionIdentifier.MinOccurs]: {
        path: { extension: 'valueInteger', questionnaire: 'minOccurs' },
    },
    [ExtensionIdentifier.MaxOccurs]: {
        path: { extension: 'valueInteger', questionnaire: 'maxOccurs' },
    },
    [ExtensionIdentifier.ItemPopulationContext]: {
        path: { extension: 'valueExpression', questionnaire: 'itemPopulationContext' },
    },
    [ExtensionIdentifier.ItemConstraint]: {
        transform: {
            fromExtensions: (extensions) => {
                return {
                    itemConstraint: extensions.map((extension) => {
                        const itemConstraintExtension = extension.extension!;
                        const humanExtension = itemConstraintExtension.find((obj) => obj.url === 'human');

                        return {
                            key: itemConstraintExtension.find((obj) => obj.url === 'key')!.valueId!,
                            requirements: itemConstraintExtension.find((obj) => obj.url === 'requirements')
                                ?.valueString,
                            severity: itemConstraintExtension.find((obj) => obj.url === 'severity')!.valueCode!,
                            human: humanExtension!.valueString!,
                            ...(humanExtension?._valueString ? { _human: humanExtension._valueString } : {}),
                            expression: itemConstraintExtension.find((obj) => obj.url === 'expression')!.valueString!,
                        };
                    }),
                };
            },
            toExtensions: (item) => {
                if (item.itemConstraint) {
                    return item.itemConstraint.map((itemConstraint) => ({
                        url: ExtensionIdentifier.ItemConstraint,
                        extension: [
                            {
                                url: 'key',
                                valueId: itemConstraint.key,
                            },
                            {
                                url: 'requirements',
                                valueString: itemConstraint.requirements,
                            },
                            {
                                url: 'severity',
                                valueCode: itemConstraint.severity,
                            },
                            {
                                url: 'human',
                                valueString: itemConstraint?.human,
                                ...(itemConstraint._human ? { _valueString: itemConstraint._human } : {}),
                            },
                            {
                                url: 'expression',
                                valueString: itemConstraint.expression,
                            },
                        ],
                    }));
                }

                return [];
            },
        },
    },
    [ExtensionIdentifier.AnswerOptionsToggleExpression]: {
        transform: {
            fromExtensions: (extensions) => {
                return {
                    answerOptionsToggleExpression: extensions.map((extension) => {
                        const answerOptionsToggleExpression = extension.extension!;

                        return {
                            expression: answerOptionsToggleExpression.find((obj) => obj.url === 'expression')!
                                .valueExpression!,
                            option: answerOptionsToggleExpression
                                .filter((obj) => obj.url === 'option')
                                .map(
                                    (obj) =>
                                        getExtensionValue(
                                            obj,
                                        ) as FCEQuestionnaireItemAnswerOptionsToggleExpressionOption,
                                ),
                        };
                    }),
                };
            },
            toExtensions: (item) => {
                if (item.answerOptionsToggleExpression) {
                    return item.answerOptionsToggleExpression.map((answerOptionsToggleExpression) => ({
                        url: ExtensionIdentifier.AnswerOptionsToggleExpression,
                        extension: [
                            ...answerOptionsToggleExpression.option.map((option) => ({
                                url: 'option',
                                ...option,
                            })),
                            {
                                url: 'expression',
                                valueExpression: answerOptionsToggleExpression.expression,
                            },
                        ],
                    }));
                }

                return [];
            },
        },
    },
    [ExtensionIdentifier.Variable]: {
        path: { extension: 'valueExpression', questionnaire: 'variable', isCollection: true },
    },
    [ExtensionIdentifier.MimeType]: {
        path: { extension: 'valueCode', questionnaire: 'mimeType', isCollection: true },
    },
    [ExtensionIdentifier.InitialExpression]: {
        path: { extension: 'valueExpression', questionnaire: 'initialExpression' },
    },
    [ExtensionIdentifier.CalculatedExpression]: {
        path: { extension: 'valueExpression', questionnaire: 'calculatedExpression' },
    },
    [ExtensionIdentifier.EnableWhenExpression]: {
        path: { extension: 'valueExpression', questionnaire: 'enableWhenExpression' },
    },
    [ExtensionIdentifier.AnswerExpression]: {
        path: { extension: 'valueExpression', questionnaire: 'answerExpression' },
    },
    [ExtensionIdentifier.CandidateExpression]: {
        path: { extension: 'valueExpression', questionnaire: 'candidateExpression' },
    },
    [ExtensionIdentifier.ChoiceColumn]: {
        transform: {
            fromExtensions: (extensions) => {
                return {
                    choiceColumn: extensions.map((extension) => {
                        const choiceColumnExtension = extension.extension!;

                        return {
                            forDisplay:
                                choiceColumnExtension.find((obj) => obj.url === 'forDisplay')?.valueBoolean ?? false,
                            path: choiceColumnExtension.find((obj) => obj.url === 'path')?.valueString,
                        };
                    }),
                };
            },
            toExtensions: (item) => {
                if (item.choiceColumn) {
                    return item.choiceColumn.map((choiceColumn) => ({
                        url: ExtensionIdentifier.ChoiceColumn,
                        extension: [
                            {
                                url: 'forDisplay',
                                valueBoolean: choiceColumn.forDisplay,
                            },
                            {
                                url: 'path',
                                valueString: choiceColumn.path,
                            },
                        ],
                    }));
                }

                return [];
            },
        },
    },
    [ExtensionIdentifier.CqfExpression]: {
        // @ts-expect-error: Type '"cqfExpression"' is not assignable to type 'keyof QuestionnaireItem'
        path: { extension: 'valueExpression', questionnaire: 'cqfExpression' },
    },

    [ExtensionIdentifier.AdjustLastToRight]: {
        path: { extension: 'valueBoolean', questionnaire: 'adjustLastToRight' },
    },
    [ExtensionIdentifier.SliderStart]: {
        path: { extension: 'valueInteger', questionnaire: 'start' },
    },
    [ExtensionIdentifier.SliderStop]: {
        path: { extension: 'valueInteger', questionnaire: 'stop' },
    },
    [ExtensionIdentifier.HelpText]: {
        path: { extension: 'valueString', questionnaire: 'helpText' },
    },
    [ExtensionIdentifier.StopLabel]: {
        path: { extension: 'valueString', questionnaire: 'stopLabel' },
    },
    [ExtensionIdentifier.Macro]: {
        path: { extension: 'valueString', questionnaire: 'macro' },
    },
    [ExtensionIdentifier.EnableChart]: {
        transform: {
            fromExtensions: (extensions) => {
                return {
                    enableChart: {
                        linkIdX: extensions[0]?.extension?.find((obj) => obj.url === 'linkIdX')?.valueString,
                        linkIdY: extensions[0]?.extension?.find((obj) => obj.url === 'linkIdY')?.valueString,
                    },
                };
            },
            toExtensions: (item) => {
                if (item.enableChart) {
                    return [
                        {
                            url: ExtensionIdentifier.EnableChart,
                            extension: [
                                {
                                    url: 'linkIdX',
                                    valueString: item.enableChart.linkIdX,
                                },
                                {
                                    url: 'linkIdY',
                                    valueString: item.enableChart.linkIdY,
                                },
                            ],
                        },
                    ];
                }

                return [];
            },
        },
    },
    [ExtensionIdentifier.EnableFiltering]: {
        path: { extension: 'valueBoolean', questionnaire: 'enableFiltering' },
    },
    [ExtensionIdentifier.EnableSort]: {
        path: { extension: 'valueBoolean', questionnaire: 'enableSort' },
    },
    [ExtensionIdentifier.DefaultSort]: {
        transform: {
            fromExtensions: (extensions) => {
                const sortIsValid = (sort: string | undefined): sort is 'asc' | 'desc' => {
                    return sort === 'asc' || sort === 'desc';
                };
                const sortValue = extensions[0]?.extension?.find((obj) => obj.url === 'sort')?.valueCode;

                return sortIsValid(sortValue)
                    ? {
                          defaultSort: {
                              linkId: extensions[0]?.extension?.find((obj) => obj.url === 'linkId')?.valueString,
                              sort: sortValue,
                          },
                      }
                    : undefined;
            },
            toExtensions: (item) => {
                if (item.defaultSort) {
                    return [
                        {
                            url: ExtensionIdentifier.DefaultSort,
                            extension: [
                                {
                                    url: 'linkId',
                                    valueString: item.defaultSort.linkId,
                                },
                                {
                                    url: 'sort',
                                    valueCode: item.defaultSort.sort,
                                },
                            ],
                        },
                    ];
                }

                return [];
            },
        },
    },
    [ExtensionIdentifier.MDEditorFeature]: {
        path: { extension: 'valueCode', questionnaire: 'mdEditorFeature', isCollection: true },
    },
    [ExtensionIdentifier.ChartYAxisRange]: {
        path: { extension: 'valueRange', questionnaire: 'chartYAxisRange' },
    },
    [ExtensionIdentifier.ChartHighlight]: {
        transform: {
            fromExtensions: (extensions) => {
                return {
                    chartHighlight: extensions.map((extension) => {
                        const chartHighlightExtension = extension.extension!;

                        return {
                            from: chartHighlightExtension.find((obj) => obj.url === 'from')?.valueDecimal ?? undefined,
                            to: chartHighlightExtension.find((obj) => obj.url === 'to')?.valueDecimal ?? undefined,
                            color: chartHighlightExtension.find((obj) => obj.url === 'color')?.valueString ?? undefined,
                        };
                    }),
                };
            },
            toExtensions: (item) => {
                if (item.chartHighlight) {
                    return item.chartHighlight.map((chartHighlight) => ({
                        url: ExtensionIdentifier.ChartHighlight,
                        extension: [
                            ...(chartHighlight.from
                                ? [
                                      {
                                          url: 'from',
                                          valueDecimal: chartHighlight.from,
                                      },
                                  ]
                                : []),
                            ...(chartHighlight.to
                                ? [
                                      {
                                          url: 'to',
                                          valueDecimal: chartHighlight.to,
                                      },
                                  ]
                                : []),
                            ...(chartHighlight.color
                                ? [
                                      {
                                          url: 'color',
                                          valueString: chartHighlight.color,
                                      },
                                  ]
                                : []),
                        ],
                    }));
                }

                return [];
            },
        },
    },
    [ExtensionIdentifier.ColumnWidth]: {
        path: { extension: 'valueQuantity', questionnaire: 'columnWidth' },
    },
    [ExtensionIdentifier.Translation]: {
        transform: {
            fromExtensions: (extensions) =>
                ({
                    translation: extensions.map((extension) => {
                        const translationExtension = extension.extension!;

                        return {
                            lang: translationExtension.find((obj) => obj.url === 'lang')!.valueCode!,
                            content: translationExtension.find((obj) => obj.url === 'content')!.valueString!,
                        };
                    }),
                }) as Partial<FCEQuestionnaireItem>,
            toExtensions: (item) => {
                const translation = (item as FCEQuestionnaireItem & { translation?: FCETranslation[] }).translation;
                if (translation) {
                    return translation.map((entry) => ({
                        url: ExtensionIdentifier.Translation,
                        extension: [
                            {
                                url: 'lang',
                                valueCode: entry.lang,
                            },
                            {
                                url: 'content',
                                valueString: entry.content,
                            },
                        ],
                    }));
                }

                return [];
            },
        },
    },
};

function getExtensionValue(extension: FHIRExtension) {
    const valueKey = Object.keys(extension).find((key) => key.startsWith('value'))! as keyof FHIRExtension;
    return {
        [valueKey]: extension[valueKey],
    };
}
