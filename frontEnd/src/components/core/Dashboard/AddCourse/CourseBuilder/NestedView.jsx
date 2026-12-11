
import { useState } from "react"

import { AiFillCaretDown } from "react-icons/ai"
import { FaPlus } from "react-icons/fa"
import { MdEdit } from "react-icons/md"
import { RiDeleteBin6Line } from "react-icons/ri"
import { RxDropdownMenu } from "react-icons/rx"

import { useDispatch, useSelector } from "react-redux"
import { toast } from "react-hot-toast"

import {
  deleteSection,
  deleteSubSection,
} from "../../../../../services/operations/courseDetailsAPI"

import { setCourse } from "../../../../../slices/courseSlice"
import ConfirmationModal from "../../../../common/ConfirmationModal"
import SubSectionModal from "./SubSectionModal"

export default function NestedView({ handleChangeEditSectionName }) {
  const { course } = useSelector((state) => state.course)
  const { token } = useSelector((state) => state.auth)

  const dispatch = useDispatch()

  const [addSubSection, setAddSubsection] = useState(null)
  const [viewSubSection, setViewSubSection] = useState(null)
  const [editSubSection, setEditSubSection] = useState(null)
  const [confirmationModal, setConfirmationModal] = useState(null)

  // Delete section
  const handleDeleteSection = async (sectionId) => {
    try {
      const result = await deleteSection({
        sectionId,
        courseId: course._id,
        token,
      })

      if (result) {
        dispatch(setCourse(result))
        toast.success("Section deleted successfully")
      }
    } catch (error) {
      console.error("Delete section error:", error)
      toast.error("Unable to delete section")
    } finally {
      setConfirmationModal(null)
    }
  }

  // Delete subsection
  const handleDeleteSubSection = async (subSectionId, sectionId) => {
    try {
      const result = await deleteSubSection({
        subSectionId,
        sectionId,
        token,
      })

      if (result) {
        const updatedCourseContent = course.courseContent.map((section) =>
          section._id === sectionId ? result : section
        )

        dispatch(
          setCourse({
            ...course,
            courseContent: updatedCourseContent,
          })
        )

        toast.success("Lecture deleted successfully")
      }
    } catch (error) {
      console.error("Delete lecture error:", error)
      toast.error("Unable to delete lecture")
    } finally {
      setConfirmationModal(null)
    }
  }

  const stopSummaryToggle = (event) => {
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <>
      <div
        className="rounded-lg bg-richblack-700 p-6 px-8"
        id="nestedViewContainer"
      >
        {(course?.courseContent || []).map((section) => (
          <details key={section._id} open>
            <summary className="flex cursor-pointer items-center justify-between border-b-2 border-b-richblack-600 py-2">

              <div className="flex items-center gap-x-3">
                <RxDropdownMenu className="text-2xl text-richblack-50" />

                <p className="font-semibold text-richblack-50">
                  {section.sectionName}
                </p>
              </div>

              <div
                className="flex items-center gap-x-3"
                onClick={stopSummaryToggle}
              >
                <button
                  type="button"
                  aria-label="Edit section"
                  onClick={() =>
                    handleChangeEditSectionName(
                      section._id,
                      section.sectionName
                    )
                  }
                >
                  <MdEdit className="text-xl text-richblack-300" />
                </button>

                <button
                  type="button"
                  aria-label="Delete section"
                  onClick={() =>
                    setConfirmationModal({
                      text1: "Delete this Section?",
                      text2:
                        "All the lectures in this section will be deleted",
                      btn1Text: "Delete",
                      btn2Text: "Cancel",
                      btn1Handler: () =>
                        handleDeleteSection(section._id),
                      btn2Handler: () => setConfirmationModal(null),
                    })
                  }
                >
                  <RiDeleteBin6Line className="text-xl text-richblack-300" />
                </button>

                <span className="font-medium text-richblack-300">|</span>

                <AiFillCaretDown className="text-xl text-richblack-300" />
              </div>
            </summary>

            <div className="px-6 pb-4">

              {(section.subSection || []).map((data) => (
                <div
                  key={data._id}
                  onClick={() => setViewSubSection(data)}
                  className="flex cursor-pointer items-center justify-between gap-x-3 border-b-2 border-b-richblack-600 py-2"
                >
                  <div className="flex items-center gap-x-3 py-2">
                    <RxDropdownMenu className="text-2xl text-richblack-50" />

                    <p className="font-semibold text-richblack-50">
                      {data.title}
                    </p>
                  </div>

                  <div
                    onClick={(event) => event.stopPropagation()}
                    className="flex items-center gap-x-3"
                  >
                    <button
                      type="button"
                      aria-label="Edit lecture"
                      onClick={() =>
                        setEditSubSection({
                          ...data,
                          sectionId: section._id,
                        })
                      }
                    >
                      <MdEdit className="text-xl text-richblack-300" />
                    </button>

                    <button
                      type="button"
                      aria-label="Delete lecture"
                      onClick={() =>
                        setConfirmationModal({
                          text1: "Delete this Sub-Section?",
                          text2: "This lecture will be deleted",
                          btn1Text: "Delete",
                          btn2Text: "Cancel",
                          btn1Handler: () =>
                            handleDeleteSubSection(
                              data._id,
                              section._id
                            ),
                          btn2Handler: () =>
                            setConfirmationModal(null),
                        })
                      }
                    >
                      <RiDeleteBin6Line className="text-xl text-richblack-300" />
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() => setAddSubsection(section._id)}
                className="mt-3 flex items-center gap-x-1 text-yellow-50"
              >
                <FaPlus className="text-lg" />
                <p>Add Lecture</p>
              </button>

            </div>
          </details>
        ))}
      </div>

      {/* Add lecture */}
      {addSubSection && (
        <SubSectionModal
          modalData={addSubSection}
          setModalData={setAddSubsection}
          add={true}
        />
      )}

      {/* View lecture */}
      {viewSubSection && (
        <SubSectionModal
          modalData={viewSubSection}
          setModalData={setViewSubSection}
          view={true}
        />
      )}

      {/* Edit lecture */}
      {editSubSection && (
        <SubSectionModal
          modalData={editSubSection}
          setModalData={setEditSubSection}
          edit={true}
        />
      )}

      {/* Confirmation modal */}
      {confirmationModal && (
        <ConfirmationModal modalData={confirmationModal} />
      )}
    </>
  )
}
