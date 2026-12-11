
import { useEffect, useState } from "react"
import { MdClose } from "react-icons/md"
import { useSelector } from "react-redux"

export default function ChipInput({
  label,
  name,
  placeholder,
  register,
  errors,
  setValue,
}) {
  const { editCourse, course } = useSelector((state) => state.course)

  const [chips, setChips] = useState([])
  const [inputValue, setInputValue] = useState("")

  // Convert stored tags into an array
  useEffect(() => {
    if (editCourse && course?.tag) {
      try {
        const parsed =
          typeof course.tag === "string"
            ? JSON.parse(course.tag)
            : course.tag

        setChips(Array.isArray(parsed) ? parsed : [])
      } catch (error) {
        console.error("Error parsing course tags:", error)
        setChips([])
      }
    }
  }, [editCourse, course])

  // Register field with React Hook Form
  useEffect(() => {
    register(name, {
      validate: (value) =>
        (Array.isArray(value) && value.length > 0) ||
        `${label} is required`,
    })
  }, [register, name, label])

  // Keep React Hook Form synchronized
  useEffect(() => {
    setValue(name, chips, {
      shouldValidate: true,
      shouldDirty: true,
    })
  }, [chips, name, setValue])

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault()

      const chipValue = inputValue.trim()

      if (!chipValue) return

      if (chips.includes(chipValue)) {
        setInputValue("")
        return
      }

      setChips((prev) => [...prev, chipValue])
      setInputValue("")
    }
  }

  const handleDeleteChip = (index) => {
    setChips((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="flex flex-col space-y-2">
      <label htmlFor={name} className="text-sm text-richblack-5">
        {label} <sup className="text-pink-200">*</sup>
      </label>

      <div className="flex w-full flex-wrap gap-2">
        {chips.map((chip, index) => (
          <div
            key={`${chip}-${index}`}
            className="flex items-center rounded-full bg-yellow-400 px-3 py-1 text-sm text-richblack-900"
          >
            {chip}

            <button
              type="button"
              onClick={() => handleDeleteChip(index)}
              className="ml-2"
              aria-label={`Remove ${chip}`}
            >
              <MdClose />
            </button>
          </div>
        ))}

        <input
          id={name}
          type="text"
          value={inputValue}
          placeholder={placeholder}
          onChange={(event) => setInputValue(event.target.value)}
          onKeyDown={handleKeyDown}
          className="form-style w-full"
        />
      </div>

      {errors[name] && (
        <span className="ml-2 text-xs text-pink-200">
          {errors[name].message || `${label} is required`}
        </span>
      )}
    </div>
  )
}
