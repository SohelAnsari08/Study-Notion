
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"

export default function RequirementsField({
  name,
  label,
  register,
  setValue,
  errors,
}) {
  const { editCourse, course } = useSelector((state) => state.course)

  const [requirement, setRequirement] = useState("")
  const [requirementsList, setRequirementsList] = useState([])

  // Populate requirements in edit mode
  useEffect(() => {
    if (editCourse && course?.instructions) {
      try {
        const parsed =
          typeof course.instructions === "string"
            ? JSON.parse(course.instructions)
            : course.instructions

        setRequirementsList(
          Array.isArray(parsed) ? parsed : []
        )
      } catch (error) {
        console.error("Error parsing requirements:", error)
        setRequirementsList([])
      }
    }
  }, [editCourse, course])

  // Register field
  useEffect(() => {
    register(name, {
      validate: (value) =>
        (Array.isArray(value) && value.length > 0) ||
        "At least one requirement is required",
    })
  }, [register, name])

  // Synchronize requirements with React Hook Form
  useEffect(() => {
    setValue(name, requirementsList, {
      shouldValidate: true,
      shouldDirty: true,
    })
  }, [requirementsList, name, setValue])

  // Add requirement
  const handleAddRequirement = () => {
    const trimmedRequirement = requirement.trim()

    if (!trimmedRequirement) return

    if (requirementsList.includes(trimmedRequirement)) {
      setRequirement("")
      return
    }

    setRequirementsList((prev) => [
      ...prev,
      trimmedRequirement,
    ])

    setRequirement("")
  }

  // Remove requirement
  const handleRemoveRequirement = (index) => {
    setRequirementsList((prev) =>
      prev.filter((_, i) => i !== index)
    )
  }

  // Allow Enter to add requirement
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault()
      handleAddRequirement()
    }
  }

  return (
    <div className="flex flex-col space-y-2">
      <label htmlFor={name} className="text-sm text-richblack-5">
        {label} <sup className="text-pink-200">*</sup>
      </label>

      <div className="flex flex-col items-start space-y-2">
        <input
          type="text"
          id={name}
          value={requirement}
          onChange={(event) => setRequirement(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter a requirement"
          className="form-style w-full"
        />

        <button
          type="button"
          onClick={handleAddRequirement}
          className="font-semibold text-yellow-50"
        >
          Add
        </button>
      </div>

      {requirementsList.length > 0 && (
        <ul className="mt-2 list-inside list-disc">
          {requirementsList.map((item, index) => (
            <li
              key={`${item}-${index}`}
              className="flex items-center text-richblack-5"
            >
              <span>{item}</span>

              <button
                type="button"
                onClick={() => handleRemoveRequirement(index)}
                className="ml-2 text-xs text-pure-greys-300"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      {errors[name] && (
        <span className="ml-2 text-xs text-pink-200">
          {errors[name].message || `${label} is required`}
        </span>
      )}
    </div>
  )
}
