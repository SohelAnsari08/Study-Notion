
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-hot-toast"
import { HiOutlineCurrencyRupee } from "react-icons/hi"
import { MdNavigateNext } from "react-icons/md"
import { useDispatch, useSelector } from "react-redux"

import {
  addCourseDetails,
  editCourseDetails,
  fetchCourseCategories,
} from "../../../../../services/operations/courseDetailsAPI"

import { setCourse, setStep } from "../../../../../slices/courseSlice"
import { COURSE_STATUS } from "../../../../../utils/constants"
import IconBtn from "../../../../common/IconBtn"
import Upload from "../Upload"
import ChipInput from "./ChipInput"
import RequirementsField from "./RequirementField"

// Safely convert stored JSON strings into arrays
const parseArray = (value) => {
  if (Array.isArray(value)) return value

  if (!value) return []

  try {
    const parsed = JSON.parse(value)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const getCategoryId = (category) => {
  if (!category) return ""
  return typeof category === "object" ? category._id : category
}

export default function CourseInformationForm() {
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      courseTitle: "",
      courseShortDesc: "",
      coursePrice: "",
      courseTags: [],
      courseBenefits: "",
      courseCategory: "",
      courseRequirements: [],
      courseImage: null,
    },
  })

  const dispatch = useDispatch()

  const { token } = useSelector((state) => state.auth)
  const { course, editCourse } = useSelector((state) => state.course)

  const [loading, setLoading] = useState(false)
  const [courseCategories, setCourseCategories] = useState([])

  // Fetch categories and populate form in edit mode
  useEffect(() => {
    const initializeForm = async () => {
      try {
        setLoading(true)

        const categories = await fetchCourseCategories()

        if (Array.isArray(categories)) {
          setCourseCategories(categories)
        }

        if (editCourse && course) {
          setValue("courseTitle", course.courseName || "")
          setValue("courseShortDesc", course.courseDescription || "")
          setValue("coursePrice", Number(course.price) || 0)

          setValue("courseTags", parseArray(course.tag))

          setValue(
            "courseBenefits",
            course.whatYouWillLearn || ""
          )

          setValue(
            "courseCategory",
            getCategoryId(course.category)
          )

          setValue(
            "courseRequirements",
            parseArray(course.instructions)
          )

          // Existing thumbnail is displayed through Upload's editData.
          // Do not treat its URL as a newly selected File.
        }
      } catch (error) {
        console.error("Error initializing course form:", error)
        toast.error("Could not load course information")
      } finally {
        setLoading(false)
      }
    }

    initializeForm()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Check whether anything has changed in edit mode
  const isFormUpdated = (data) => {
    const currentValues = getValues()

    const currentTags = currentValues.courseTags || []
    const oldTags = parseArray(course.tag)

    const currentRequirements =
      currentValues.courseRequirements || []

    const oldRequirements = parseArray(course.instructions)

    const selectedImage = data.courseImage

    return (
      data.courseTitle !== (course.courseName || "") ||

      data.courseShortDesc !== (course.courseDescription || "") ||

      Number(data.coursePrice) !== Number(course.price) ||

      JSON.stringify(currentTags) !== JSON.stringify(oldTags) ||

      data.courseBenefits !== (course.whatYouWillLearn || "") ||

      currentValues.courseCategory !== getCategoryId(course.category) ||

      JSON.stringify(currentRequirements) !==
        JSON.stringify(oldRequirements) ||

      selectedImage instanceof File
    )
  }

  // Submit form
  const onSubmit = async (data) => {
    if (!token) {
      toast.error("Please login again")
      return
    }

    const formData = new FormData()

    try {
      setLoading(true)

      // EDIT COURSE
      if (editCourse) {
        if (!course?._id) {
          toast.error("Course information is missing")
          return
        }

        if (!isFormUpdated(data)) {
          toast.error("No changes made to the form")
          return
        }

        const currentValues = getValues()

        formData.append("courseId", course._id)

        if (data.courseTitle !== (course.courseName || "")) {
          formData.append("courseName", data.courseTitle)
        }

        if (
          data.courseShortDesc !==
          (course.courseDescription || "")
        ) {
          formData.append(
            "courseDescription",
            data.courseShortDesc
          )
        }

        if (Number(data.coursePrice) !== Number(course.price)) {
          formData.append("price", data.coursePrice)
        }

        if (
          JSON.stringify(currentValues.courseTags || []) !==
          JSON.stringify(parseArray(course.tag))
        ) {
          formData.append(
            "tag",
            JSON.stringify(data.courseTags || [])
          )
        }

        if (
          data.courseBenefits !==
          (course.whatYouWillLearn || "")
        ) {
          formData.append(
            "whatYouWillLearn",
            data.courseBenefits
          )
        }

        if (
          currentValues.courseCategory !==
          getCategoryId(course.category)
        ) {
          formData.append("category", data.courseCategory)
        }

        if (
          JSON.stringify(currentValues.courseRequirements || []) !==
          JSON.stringify(parseArray(course.instructions))
        ) {
          formData.append(
            "instruction",
            JSON.stringify(data.courseRequirements || [])
          )
        }

        // Send thumbnail only when a new file is selected
        if (data.courseImage instanceof File) {
          formData.append("thumnailImage", data.courseImage)
        }

        const result = await editCourseDetails(formData, token)

        if (result) {
          dispatch(setCourse(result))
          dispatch(setStep(2))
        }

        return
      }

      // CREATE NEW COURSE

      if (!(data.courseImage instanceof File)) {
        toast.error("Please upload a course thumbnail")
        return
      }

      formData.append("courseName", data.courseTitle)
      formData.append("courseDescription", data.courseShortDesc)
      formData.append("price", data.coursePrice)

      formData.append("tag", JSON.stringify(data.courseTags || []))

      formData.append("whatYouWillLearn", data.courseBenefits)
      formData.append("category", data.courseCategory)

      formData.append("status", COURSE_STATUS.DRAFT)

      formData.append(
        "instruction",
        JSON.stringify(data.courseRequirements || [])
      )

      formData.append("thumnailImage", data.courseImage)

      const result = await addCourseDetails(formData, token)

      if (result) {
        dispatch(setCourse(result))
        dispatch(setStep(2))
      }
    } catch (error) {
      console.error("Course form submission error:", error)
      toast.error("Something went wrong while saving the course")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6"
    >
      {/* Course Title */}
      <div className="flex flex-col space-y-2">
        <label htmlFor="courseTitle" className="text-sm text-richblack-5">
          Course Title <sup className="text-pink-200">*</sup>
        </label>

        <input
          id="courseTitle"
          placeholder="Enter Course Title"
          {...register("courseTitle", { required: "Course title is required" })}
          className="form-style w-full"
        />

        {errors.courseTitle && (
          <span className="text-xs text-pink-200">
            {errors.courseTitle.message}
          </span>
        )}
      </div>

      {/* Description */}
      <div className="flex flex-col space-y-2">
        <label htmlFor="courseShortDesc" className="text-sm text-richblack-5">
          Course Short Description <sup className="text-pink-200">*</sup>
        </label>

        <textarea
          id="courseShortDesc"
          placeholder="Enter Description"
          {...register("courseShortDesc", {
            required: "Course description is required",
          })}
          className="form-style min-h-[130px] w-full resize-none"
        />

        {errors.courseShortDesc && (
          <span className="text-xs text-pink-200">
            {errors.courseShortDesc.message}
          </span>
        )}
      </div>

      {/* Price */}
      <div className="flex flex-col space-y-2">
        <label htmlFor="coursePrice" className="text-sm text-richblack-5">
          Course Price <sup className="text-pink-200">*</sup>
        </label>

        <div className="relative">
          <input
            id="coursePrice"
            type="number"
            min="0"
            step="any"
            placeholder="Enter Course Price"
            {...register("coursePrice", {
              required: "Course price is required",
              valueAsNumber: true,
              min: {
                value: 0,
                message: "Price cannot be negative",
              },
              validate: (value) =>
                Number.isFinite(value) || "Enter a valid price",
            })}
            className="form-style w-full !pl-12"
          />

          <HiOutlineCurrencyRupee className="absolute left-3 top-1/2 -translate-y-1/2 text-2xl text-richblack-400" />
        </div>

        {errors.coursePrice && (
          <span className="text-xs text-pink-200">
            {errors.coursePrice.message}
          </span>
        )}
      </div>

      {/* Category */}
      <div className="flex flex-col space-y-2">
        <label htmlFor="courseCategory" className="text-sm text-richblack-5">
          Course Category <sup className="text-pink-200">*</sup>
        </label>

        <select
          id="courseCategory"
          {...register("courseCategory", {
            required: "Please select a category",
          })}
          className="form-style w-full"
        >
          <option value="">Choose a Category</option>

          {courseCategories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>

        {errors.courseCategory && (
          <span className="text-xs text-pink-200">
            {errors.courseCategory.message}
          </span>
        )}
      </div>

      {/* Tags */}
      <ChipInput
        label="Tags"
        name="courseTags"
        placeholder="Enter Tags and press Enter"
        register={register}
        errors={errors}
        setValue={setValue}
      />

      {/* Thumbnail */}
      <Upload
        name="courseImage"
        label="Course Thumbnail"
        register={register}
        setValue={setValue}
        errors={errors}
        editData={editCourse ? course?.thumbnail : null}
      />

      {/* Benefits */}
      <div className="flex flex-col space-y-2">
        <label htmlFor="courseBenefits" className="text-sm text-richblack-5">
          Benefits of the course <sup className="text-pink-200">*</sup>
        </label>

        <textarea
          id="courseBenefits"
          placeholder="Enter benefits of the course"
          {...register("courseBenefits", {
            required: "Course benefits are required",
          })}
          className="form-style min-h-[130px] w-full resize-none"
        />

        {errors.courseBenefits && (
          <span className="text-xs text-pink-200">
            {errors.courseBenefits.message}
          </span>
        )}
      </div>

      {/* Requirements */}
      <RequirementsField
        name="courseRequirements"
        label="Requirements/Instructions"
        register={register}
        setValue={setValue}
        errors={errors}
      />

      {/* Buttons */}
      <div className="flex justify-end gap-x-2">
        {editCourse && (
          <button
            type="button"
            onClick={() => dispatch(setStep(2))}
            disabled={loading}
            className="flex items-center gap-x-2 rounded-md bg-richblack-300 px-5 py-2 font-semibold text-richblack-900"
          >
            Continue Without Saving
          </button>
        )}

        <IconBtn
          type="submit"
          disabled={loading}
          text={loading ? "Saving..." : !editCourse ? "Next" : "Save Changes"}
        >
          <MdNavigateNext />
        </IconBtn>
      </div>
    </form>
  )
}
