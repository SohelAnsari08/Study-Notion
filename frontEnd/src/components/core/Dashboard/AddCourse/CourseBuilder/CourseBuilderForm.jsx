
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-hot-toast"
import { IoAddCircleOutline } from "react-icons/io5"
import { MdNavigateNext } from "react-icons/md"
import { useDispatch, useSelector } from "react-redux"

import {
  createSection,
  updateSection,
} from "../../../../../services/operations/courseDetailsAPI"

import {
  setCourse,
  setEditCourse,
  setStep,
} from "../../../../../slices/courseSlice"

import IconBtn from "../../../../common/IconBtn"
import NestedView from "./NestedView"

export default function CourseBuilderForm() {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      sectionName: "",
    },
  })

  const { course } = useSelector((state) => state.course)
  const { token } = useSelector((state) => state.auth)

  const [loading, setLoading] = useState(false)
  const [editSectionName, setEditSectionName] = useState(null)

  const dispatch = useDispatch()

  const onSubmit = async (data) => {
    if (!course?._id) {
      toast.error("Course information is missing")
      return
    }

    if (!token) {
      toast.error("Please login again")
      return
    }

    const sectionName = data.sectionName.trim()

    if (!sectionName) {
      toast.error("Section name cannot be empty")
      return
    }

    try {
      setLoading(true)

      let result

      if (editSectionName) {
        result = await updateSection(
          {
            sectionName,
            sectionId: editSectionName,
            courseId: course._id,
          },
          token
        )
      } else {
        result = await createSection(
          {
            sectionName,
            courseId: course._id,
          },
          token
        )
      }

      if (result) {
        dispatch(setCourse(result))
        setEditSectionName(null)
        reset({ sectionName: "" })
      }
    } catch (error) {
      console.error("Section submission error:", error)
      toast.error("Unable to save section")
    } finally {
      setLoading(false)
    }
  }

  const cancelEdit = () => {
    setEditSectionName(null)
    reset({ sectionName: "" })
  }

  const handleChangeEditSectionName = (sectionId, sectionName) => {
    if (editSectionName === sectionId) {
      cancelEdit()
      return
    }

    setEditSectionName(sectionId)
    setValue("sectionName", sectionName, {
      shouldValidate: true,
    })
  }

  const goToNext = () => {
    const sections = course?.courseContent || []

    if (sections.length === 0) {
      toast.error("Please add at least one section")
      return
    }

    if (
      sections.some(
        (section) => !section.subSection || section.subSection.length === 0
      )
    ) {
      toast.error("Please add at least one lecture in each section")
      return
    }

    dispatch(setStep(3))
  }

  const goBack = () => {
    dispatch(setStep(1))
    dispatch(setEditCourse(true))
  }

  return (
    <div className="space-y-8 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6">

      <p className="text-2xl font-semibold text-richblack-5">
        Course Builder
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <div className="flex flex-col space-y-2">
          <label htmlFor="sectionName" className="text-sm text-richblack-5">
            Section Name <sup className="text-pink-200">*</sup>
          </label>

          <input
            id="sectionName"
            disabled={loading}
            placeholder="Add a section to build your course"
            {...register("sectionName", {
              required: "Section name is required",
              validate: (value) =>
                value.trim().length > 0 || "Section name cannot be empty",
            })}
            className="form-style w-full"
          />

          {errors.sectionName && (
            <span className="ml-2 text-xs text-pink-200">
              {errors.sectionName.message}
            </span>
          )}
        </div>

        <div className="flex items-end gap-x-4">

          <IconBtn
            type="submit"
            disabled={loading}
            text={
              loading
                ? "Saving..."
                : editSectionName
                  ? "Edit Section Name"
                  : "Create Section"
            }
            outline={true}
          >
            <IoAddCircleOutline size={20} className="text-yellow-50" />
          </IconBtn>

          {editSectionName && (
            <button
              type="button"
              disabled={loading}
              onClick={cancelEdit}
              className="text-sm text-richblack-300 underline"
            >
              Cancel Edit
            </button>
          )}

        </div>
      </form>

      {(course?.courseContent || []).length > 0 && (
        <NestedView
          handleChangeEditSectionName={handleChangeEditSectionName}
        />
      )}

      <div className="flex justify-end gap-x-3">

        <button
          type="button"
          onClick={goBack}
          disabled={loading}
          className="flex cursor-pointer items-center gap-x-2 rounded-md bg-richblack-300 px-[20px] py-[8px] font-semibold text-richblack-900"
        >
          Back
        </button>

        <IconBtn
          type="button"
          disabled={loading}
          text="Next"
          onclick={goToNext}
        >
          <MdNavigateNext />
        </IconBtn>

      </div>
    </div>
  )
}
