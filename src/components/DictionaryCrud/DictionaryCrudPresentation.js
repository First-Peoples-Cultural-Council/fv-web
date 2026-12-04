import React, { Fragment } from 'react'
import PropTypes from 'prop-types'
import * as yup from 'yup'

// FPCC
import Form from 'components/Form'
import DeleteButton from 'components/DeleteButton'
import { getFriendlyType } from 'common/utils/stringHelpers'
import { TYPE_WORD, TYPE_PHRASE, WARNING } from 'common/constants'
import {
  MAX_ACKNOWLEDGEMENTS,
  MAX_AUDIO,
  MAX_CATEGORIES,
  MAX_DOCUMENTS,
  MAX_IMAGES,
  MAX_NOTES,
  MAX_PRONUNCIATIONS,
  MAX_RELATED_ENTRIES,
  MAX_SPELLINGS,
  MAX_TRANSLATIONS,
  MAX_VIDEOS,
} from 'common/constants/limits'
import getIcon from 'common/utils/getIcon'
import { definitions } from 'common/utils/validationHelpers'
import useEditForm from 'common/hooks/useEditForm'
import useSearchParamsState from 'common/hooks/useSearchParamsState'
import AlertBanner from 'components/AlertBanner'

function DictionaryCrudPresentation({
  backHandler,
  dataToEdit,
  submitHandler,
  deleteHandler,
  type,
  isCreate,
  partsOfSpeech,
}) {
  const [activeStep, setActiveStep] = useSearchParamsState({
    searchParamName: 'step',
    defaultValue: '0',
  })
  const activeStepNumber = Number(activeStep)

  const validator = yup.object().shape({
    acknowledgements: definitions.textArray({ charCount: 500 }),
    alternateSpellings: definitions.textArray(),
    categories: definitions.objectArray(),
    notes: definitions.textArray({ charCount: 500 }),
    partOfSpeech: definitions.uuid(),
    pronunciations: definitions.textArray(),
    relatedAudio: definitions.objectArray(),
    relatedDocuments: definitions.objectArray(),
    relatedEntries: definitions.objectArray(),
    relatedImages: definitions.objectArray(),
    relatedVideos: definitions.objectArray(),
    relatedVideoLinks: definitions.relatedVideoUrlsArray(),
    title: definitions
      .title({ charCount: 225 })
      .required('You must enter at least 1 character in this field.'),
    translations: definitions.textArray(),
  })

  const defaultValues = {
    acknowledgements: [],
    alternateSpellings: [],
    categories: [],
    notes: [],
    partOfSpeech: '',
    pronunciations: [],
    relatedAudio: [],
    relatedDocuments: [],
    relatedEntries: [],
    relatedImages: [],
    relatedVideos: [],
    relatedVideoLinks: [],
    title: '',
    type: type || TYPE_WORD,
    translations: [],
    visibility: '',
    includeInKids: 'true',
    includeInGames: 'true',
  }

  const {
    control,
    handleSubmit,
    formState,
    register,
    reset,
    resetField,
    trigger,
  } = useEditForm({
    defaultValues,
    validator,
    dataToEdit,
  })

  const steps = [
    { title: `Add ${getFriendlyType({ type })} content` },
    { title: 'Add media and other info' },
    { title: 'Save and finish' },
  ]
  const lastStep = steps.length - 1

  const stepHandle = async (step) => {
    const isValid = await trigger()
    if (isValid) {
      setActiveStep(String(step))
    }
  }

  const forwardStep = () => {
    if (activeStep < lastStep) stepHandle(activeStepNumber + 1)
  }

  const backStep = () => {
    if (activeStep > 0) {
      const stepToGoTo = activeStepNumber - 1
      setActiveStep(String(stepToGoTo))
    } else backHandler()
  }

  const onFinishClick = () => {
    if (activeStepNumber !== lastStep) stepHandle(lastStep)
  }

  function getStepContent(step) {
    switch (Number(step)) {
      case 0:
        return (
          <Fragment key={step}>
            <div className="col-span-12">
              <Form.TextField
                label={`${getFriendlyType({
                  type,
                  titleCase: true,
                })} in your language`}
                nameId="title"
                register={register}
                formState={formState}
              />
            </div>
            <div className="col-span-12">
              <Form.TextArrayField
                label="Translations"
                nameId="translations"
                register={register}
                control={control}
                formState={formState}
                maxItems={MAX_TRANSLATIONS}
                hideLabel
              />
            </div>
            <div className="col-span-12">
              <Form.AudioArrayField
                label="Audio"
                nameId="relatedAudio"
                control={control}
                errors={formState?.errors}
                maxItems={MAX_AUDIO}
              />
            </div>
            <div className="col-span-12">
              <Form.CategoryArrayField
                label="Categories"
                nameId="categories"
                control={control}
                register={register}
                maxItems={MAX_CATEGORIES}
                errors={formState?.errors}
              />
            </div>
            <div className="col-span-12">
              <Form.EntryArrayField
                label="Related content"
                nameId="relatedEntries"
                control={control}
                register={register}
                helpText={`Words and phrases related to your ${getFriendlyType({
                  type,
                })}`}
                maxItems={MAX_RELATED_ENTRIES}
                types={[TYPE_WORD, TYPE_PHRASE]}
                displayValue={dataToEdit?.title}
                errors={formState?.errors}
              />
            </div>
            <div className="col-span-12">
              <Form.TextArrayField
                label="Notes"
                nameId="notes"
                register={register}
                control={control}
                formState={formState}
                maxItems={MAX_NOTES}
              />
            </div>
            <div className="col-span-12">
              <Form.TextArrayField
                label="Acknowledgements"
                nameId="acknowledgements"
                register={register}
                control={control}
                formState={formState}
                maxItems={MAX_ACKNOWLEDGEMENTS}
              />
            </div>
          </Fragment>
        )
      case 1:
        return (
          <Fragment key={step}>
            <div className="col-span-12">
              <Form.ImageArrayField
                label="Images"
                nameId="relatedImages"
                control={control}
                errors={formState?.errors}
                maxItems={MAX_IMAGES}
              />
            </div>
            <div className="col-span-12">
              <Form.VideoArrayField
                label="Videos"
                nameId="relatedVideos"
                control={control}
                errors={formState?.errors}
                maxItems={MAX_VIDEOS}
              />
            </div>
            <div className="col-span-12">
              <Form.DocumentArrayField
                label="Documents"
                nameId="relatedDocuments"
                control={control}
                errors={formState?.errors}
                maxItems={MAX_DOCUMENTS}
              />
            </div>
            <div className="col-span-6">
              <Form.Autocomplete
                label="Part of speech"
                nameId="partOfSpeech"
                control={control}
                options={partsOfSpeech}
                errors={formState?.errors}
                helpText="NB: Most commonly applied to words and not phrases."
              />
            </div>
            <div className="col-span-12">
              <Form.TextArrayField
                label="Pronunciations"
                nameId="pronunciations"
                register={register}
                control={control}
                formState={formState}
                maxItems={MAX_PRONUNCIATIONS}
              />
            </div>
            <div className="col-span-12">
              <Form.TextArrayField
                label="Alternate spellings"
                nameId="alternateSpellings"
                register={register}
                control={control}
                formState={formState}
                maxItems={MAX_SPELLINGS}
              />
            </div>
          </Fragment>
        )
      case 2:
        return (
          <Fragment key={step}>
            <div className="col-span-12">
              <Form.Visibility
                control={control}
                errors={formState?.errors}
                resetField={resetField}
              />
            </div>
            <Form.Audience control={control} errors={formState?.errors} />
            {!isCreate && (
              <div className="col-span-12">
                <div className="rounded-lg">
                  <Form.RadioButtons
                    label="Type"
                    control={control}
                    errors={formState?.errors}
                    nameId="type"
                    options={[
                      { label: 'Word', value: TYPE_WORD },
                      { label: 'Phrase', value: TYPE_PHRASE },
                    ]}
                    helpText="⚠️ Changing this will impact where your entry appears on your site."
                  />
                </div>
              </div>
            )}
          </Fragment>
        )
      default:
        return <Fragment key="Unknown step">Unknown step</Fragment>
    }
  }

  return isCreate ? (
    <div
      id="DictionaryCrudPresentation_Create"
      className="flex flex-col max-w-5xl p-8 space-y-4 min-h-screen"
    >
      <div className="w-full flex justify-center">
        <Form.Header title={`Create ${getFriendlyType({ type })}`} />
      </div>
      <Form.Stepper onClickCallback={stepHandle} steps={steps} />
      <form
        id="DictionaryForm"
        onReset={reset}
        className="grow grid grid-cols-1 gap-8 content-between"
      >
        <div className="space-y-5 w-full">
          <section>
            <div className="shadow rounded-md">
              <div className="grid grid-cols-12 gap-x-10 gap-y-8 bg-white p-8 rounded-md">
                {getStepContent(activeStepNumber)}
              </div>
            </div>
          </section>
        </div>
        <section className="flex w-full justify-end">
          <div className="space-x-2 flex items-center h-10">
            <button
              data-testid="DashboardPreviousCancelButton"
              type="button"
              onClick={backStep}
              className="btn-secondary btn-md"
            >
              {getIcon(activeStepNumber < 1 ? 'Close' : 'Previous')}
              <span>{activeStep < 1 ? 'Cancel' : 'Previous step'}</span>
            </button>
            <button
              data-testid="DashboardFinishButton"
              type="button"
              onClick={
                activeStepNumber !== lastStep
                  ? onFinishClick
                  : handleSubmit(submitHandler)
              }
              className="btn-primary btn-md"
            >
              {getIcon('Save')}
              <span>Finish</span>
            </button>
            <button
              data-testid="DashboardNextStepButton"
              type="button"
              onClick={forwardStep}
              className={`${
                activeStepNumber === lastStep ? 'opacity-0 cursor-default' : ''
              } btn-secondary btn-md`}
            >
              <span>Next step</span>
              {getIcon('Next')}
            </button>
          </div>
        </section>
      </form>
    </div>
  ) : (
    <div
      id="DictionaryCrudPresentation_Edit"
      className="flex flex-col max-w-5xl p-8 space-y-2 min-h-screen"
    >
      <div>
        <div className="w-full flex justify-center">
          <Form.Header
            title={`Edit ${getFriendlyType({ type })}: ${dataToEdit?.title}`}
          />
        </div>
        <div className="flex w-full justify-end">
          <DeleteButton.Presentation
            deleteHandler={deleteHandler}
            label={`Delete ${getFriendlyType({ type })}`}
            message={`Are you sure you want to delete this ${getFriendlyType({
              type,
            })} from your site?`}
          />
        </div>
        {dataToEdit?.isImmersionLabel && (
          <div className="flex w-full justify-center mt-2">
            <AlertBanner.Presentation
              alertType={WARNING}
              message={`This ${getFriendlyType({
                type,
              })} is being used as an immersion label for your site. Any edits to its spelling or visibility will impact the places where that label appears.`}
            />
          </div>
        )}
      </div>
      <form
        id="DictionaryForm"
        onReset={reset}
        className="grow grid grid-cols-1 gap-2 content-between"
      >
        <div className="space-y-5 w-full">
          <section>
            <div className="shadow rounded-md">
              <div className="grid grid-cols-12 gap-x-10 gap-y-8 bg-white p-8 rounded-md">
                {steps.map((step, stepIdx) => getStepContent(stepIdx))}
              </div>
            </div>
          </section>
        </div>
        <section className="flex w-full justify-end">
          <div>
            <Form.SubmitButtons
              submitLabel="Save changes"
              submitIcon="Save"
              cancelIcon="Close"
              cancelLabel="Cancel"
              onCancelClick={backHandler}
              onSubmitClick={handleSubmit(submitHandler)}
            />
          </div>
        </section>
      </form>
    </div>
  )
}

// PROPTYPES
const { array, bool, func, object, string } = PropTypes

DictionaryCrudPresentation.propTypes = {
  backHandler: func,
  submitHandler: func,
  deleteHandler: func,
  dataToEdit: object,
  type: string,
  isCreate: bool,
  partsOfSpeech: array,
}

export default DictionaryCrudPresentation
