
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-hot-toast"
import { RxCross2 } from "react-icons/rx"
import { useDispatch, useSelector } from "react-redux"

import {
  createSubSection,
  updateSubSection,
} from "../../../../../services/operations/courseDetailsAPI"

import { setCourse } from "../../../../../slices/courseSlice"
import IconBtn from "../../../../common/IconBtn"
import Upload from "../Upload"

export default function SubSectionModal({
  modalData,
  setModalData,
  add = false,
  view = false,
  edit = false,
}) {
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      lectureTitle: "",
      lectureDesc: "",
      lectureVideo: null,
    },
  })

  const dispatch = useDispatch()

  const [loading, setLoading] = useState(false)

  const { token } = useSelector((state) => state.auth)
  const { course } = useSelector((state) => state.course)

  // Populate existing lecture data
  useEffect(() => {
    if (view || edit) {
      setValue("lectureTitle", modalData?.title || "")
      setValue("lectureDesc", modalData?.description || "")

      // Existing video URL is displayed through Upload's editData/viewData.
      // Do not set it as a new file.
    }
  }, [view, edit, modalData, setValue])

  // Check whether the form has changed
  const isFormUpdated = (data) => {
    return (
      data.lectureTitle !== modalData.title ||
      data.lectureDesc !== modalData.description ||
      data.lectureVideo instanceof File
    )
  }

  // Edit lecture
  const handleEditSubsection = async (data) => {
    const formData = new FormData()

    formData.append("sectionId", modalData.sectionId)
    formData.append("subSectionId", modalData._id)
    formData.append("timeDuration","1h");
    if (data.lectureTitle !== modalData.title) {
      formData.append("title", data.lectureTitle)
    }

    if (data.lectureDesc !== modalData.description) {
      formData.append("description", data.lectureDesc)
    }

    // Only upload a new video if the user selected a new File
    if (data.lectureVideo instanceof File) {
      formData.append("videoFile", data.lectureVideo)
    }

    try {
      setLoading(true)

      const result = await updateSubSection(formData, token)

      if (result) {
        const updatedCourseContent = course.courseContent.map(
          (section) =>
            section._id === modalData.sectionId
              ? result
              : section
        )

        dispatch(
          setCourse({
            ...course,
            courseContent: updatedCourseContent,
          })
        )

        toast.success("Lecture updated successfully")
        setModalData(null)
      }
    } catch (error) {
      console.error("Update lecture error:", error)
      toast.error("Unable to update lecture")
    } finally {
      setLoading(false)
    }
  }

  // Create lecture
  const handleCreateSubsection = async (data) => {
    if (!(data.lectureVideo instanceof File)) {
      toast.error("Please upload a lecture video")
      return
    }

    const formData = new FormData()

    formData.append("sectionId", modalData)
    formData.append("title", data.lectureTitle)
    formData.append("description", data.lectureDesc)
    formData.append("timeDuration", "1h")
    formData.append("videoFile", data.lectureVideo)

    try {
      setLoading(true)

      const result = await createSubSection(formData, token)

      if (result) {
        const updatedCourseContent = course.courseContent.map(
          (section) =>
            section._id === modalData ? result : section
        )

        dispatch(
          setCourse({
            ...course,
            courseContent: updatedCourseContent,
          })
        )

        toast.success("Lecture created successfully")
        setModalData(null)
      }
    } catch (error) {
      console.error("Create lecture error:", error)
      toast.error("Unable to create lecture")
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = async (data) => {
    if (view) return

    if (!token) {
      toast.error("Please login again")
      return
    }

    if (!course?._id) {
      toast.error("Course information is missing")
      return
    }

    if (edit) {
      if (!isFormUpdated(data)) {
        toast.error("No changes made to the form")
        return
      }

      await handleEditSubsection(data)
      return
    }

    await handleCreateSubsection(data)
  }

  return (
    <div className="fixed inset-0 z-[1000] !mt-0 grid h-screen w-screen place-items-center overflow-auto bg-white bg-opacity-10 backdrop-blur-sm">

      <div className="my-10 w-11/12 max-w-[700px] rounded-lg border border-richblack-400 bg-richblack-800">

        {/* Header */}
        <div className="flex items-center justify-between rounded-t-lg bg-richblack-700 p-5">

          <p className="text-xl font-semibold text-richblack-5">
            {view && "Viewing"}
            {add && "Adding"}
            {edit && "Editing"} Lecture
          </p>

          <button
            type="button"
            disabled={loading}
            onClick={() => setModalData(null)}
          >
            <RxCross2 className="text-2xl text-richblack-5" />
          </button>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-8 px-8 py-10"
        >

          {/* Video */}
          <Upload
            name="lectureVideo"
            label="Lecture Video"
            register={register}
            setValue={setValue}
            errors={errors}
            video={true}
            viewData={view ? modalData?.videoUrl : null}
            editData={edit ? modalData?.videoUrl : null}
          />

          {/* Lecture Title */}
          <div className="flex flex-col space-y-2">

            <label
              htmlFor="lectureTitle"
              className="text-sm text-richblack-5"
            >
              Lecture Title {!view && (
                <sup className="text-pink-200">*</sup>
              )}
            </label>

            <input
              disabled={view || loading}
              id="lectureTitle"
              placeholder="Enter Lecture Title"
              {...register("lectureTitle", {
                required: "Lecture title is required",
              })}
              className="form-style w-full"
            />

            {errors.lectureTitle && (
              <span className="ml-2 text-xs text-pink-200">
                {errors.lectureTitle.message}
              </span>
            )}

          </div>

          {/* Description */}
          <div className="flex flex-col space-y-2">

            <label
              htmlFor="lectureDesc"
              className="text-sm text-richblack-5"
            >
              Lecture Description {!view && (
                <sup className="text-pink-200">*</sup>
              )}
            </label>

            <textarea
              disabled={view || loading}
              id="lectureDesc"
              placeholder="Enter Lecture Description"
              {...register("lectureDesc", {
                required: "Lecture description is required",
              })}
              className="form-style min-h-[130px] w-full resize-none"
            />

            {errors.lectureDesc && (
              <span className="ml-2 text-xs text-pink-200">
                {errors.lectureDesc.message}
              </span>
            )}

          </div>

          {/* Submit */}
          {!view && (
            <div className="flex justify-end">

              <IconBtn
                type="submit"
                disabled={loading}
                text={
                  loading
                    ? "Uploading..."
                    : edit
                      ? "Save Changes"
                      : "Save"
                }
              />

            </div>
          )}

        </form>
      </div>
    </div>
  )
}
