import AddAudiobookForm from './AddAudiobookForm'

// The add PAGE: page layout and heading, then the form
function AddAudiobook() {
  return (
    <div className="mx-auto w-[90%] max-w-2xl pb-20">
      <h2 className="mb-8 text-center text-[28px] font-medium leading-tight">
        Add an audiobook
      </h2>
      <AddAudiobookForm />
    </div>
  )
}

export default AddAudiobook
