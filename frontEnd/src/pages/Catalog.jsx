import React, { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { useParams } from "react-router-dom"

import Footer from "../components/common/footer"
import Course_Card from "../components/core/Catalog/Course_Card"
import Course_Slider from "../components/core/Catalog/Course_Slider"
import { apiConnector } from "../services/apiConnector"
import { categories } from "../services/apis"
import { getCatalogPageData } from "../services/operations/pageAndComponntDatas"
import Error from "./Error"

function Catalog() {
  const { loading } = useSelector((state) => state.profile)
  const { catalogName } = useParams()

  const [active, setActive] = useState(1)
  const [catalogPageData, setCatalogPageData] = useState(null)
  const [categoryId, setCategoryId] = useState("")
  const [categoryLoading, setCategoryLoading] = useState(true)
  const [dataLoading, setDataLoading] = useState(false)

  // Fetch all categories and find the selected category
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategoryLoading(true)
        setCategoryId("")
        setCatalogPageData(null)

        const res = await apiConnector(
          "GET",
          categories.CATEGORIES_API
        )

        const category = res?.data?.getAllCategory?.find(
          (ct) =>
            ct.name.toLowerCase().trim() ===
            catalogName?.toLowerCase().trim()
        )

        if (category) {
          setCategoryId(category._id)
        } else {
          console.log("Category not found:", catalogName)
        }
      } catch (error) {
        console.log("Could not fetch Categories.", error)
      } finally {
        setCategoryLoading(false)
      }
    }

    fetchCategories()
  }, [catalogName])

  // Fetch catalog page data
  useEffect(() => {
    if (!categoryId) return

    const fetchCatalogData = async () => {
      try {
        setDataLoading(true)

        const res = await getCatalogPageData(categoryId)

        console.log("Catalog Page Data:", res)

        setCatalogPageData(res)
      } catch (error) {
        console.log("Could not fetch Catalog Page Data.", error)
        setCatalogPageData({ success: false })
      } finally {
        setDataLoading(false)
      }
    }

    fetchCatalogData()
  }, [categoryId])

  // Loading state
  if (
    loading ||
    categoryLoading ||
    dataLoading ||
    (categoryId && !catalogPageData)
  ) {
    return (
      <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
        <div className="spinner"></div>
      </div>
    )
  }

  // Error state
  if (!categoryId || !catalogPageData?.success) {
    return <Error />
  }

  // Extract data from API response
  const selectedCategory = catalogPageData?.data?.selectedCourse
  const differentCategory =
    catalogPageData?.data?.differentCategories || []
  const mostSellingCourses =
    catalogPageData?.data?.mostSellingCourses || []
  console.log("mostSellingCourses:",mostSellingCourses);
  // Selected category courses
  const selectedCourses = selectedCategory?.course || []

  // Sort courses according to selected tab
  const sortedCourses =
    active === 1
      ? [...selectedCourses].sort(
          (a, b) =>
            (b.studentEnrolled?.length || 0) -
            (a.studentEnrolled?.length || 0)
        )
      : [...selectedCourses].sort(
          (a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        )
    console.log("Sorted Course:",sortedCourses)
  return (
    <>
      {/* Hero Section */}
      <div className="box-content bg-richblack-800 px-4">
        <div className="mx-auto flex min-h-[260px] max-w-maxContentTab flex-col justify-center gap-4 lg:max-w-maxContent">
          <p className="text-sm text-richblack-300">
            Home / Catalog /
            <span className="text-yellow-25">
              {" "}{selectedCategory?.name}
            </span>
          </p>

          <p className="text-3xl text-richblack-5">
            {selectedCategory?.name}
          </p>

          <p className="max-w-[870px] text-richblack-200">
            {selectedCategory?.description}
          </p>
        </div>
      </div>

      {/* Section 1: Selected Category Courses */}
      <div className="mx-auto box-content w-full text-richblack-50 max-w-maxContentTab px-4 py-12 lg:max-w-maxContent">
        <div className="section_heading font-bold text-[35px] leading-6">
          Courses to get you started
        </div>

        <div className="my-4 flex border-b border-b-richblack-600 text-sm">
          <p
            className={`cursor-pointer px-4 py-2 ${
              active === 1
                ? "border-b border-b-yellow-25 text-yellow-25"
                : "text-richblack-50"
            }`}
            onClick={() => setActive(1)}
          >
            Most Popular
          </p>

          <p
            className={`cursor-pointer px-4 py-2 ${
              active === 2
                ? "border-b border-b-yellow-25 text-yellow-25"
                : "text-richblack-50"
            }`}
            onClick={() => setActive(2)}
          >
            New
          </p>
        </div>

        <div>
          <Course_Slider Courses={sortedCourses} />
        </div>
      </div>

      {/* Section 2: Other Categories */}
      {differentCategory.map(
        (category) =>
          category.course?.length > 0 && (
            <div
              key={category._id}
              className="mx-auto box-content w-full max-w-maxContentTab px-4 py-12 lg:max-w-maxContent"
            >
              <div className="section_heading text-richblack-5 font-normal text-[25px]">
                Top courses in {category.name}
              </div>

              <div className="py-8">
                <Course_Slider Courses={category.course} />
              </div>
            </div>
          )
      )}

      {/* Section 3: Most Selling Courses */}
      <div className="mx-auto box-content w-full max-w-maxContentTab px-4 py-12 lg:max-w-maxContent">
        <div className="section_heading text-richblack-5 font-normal text-[25px]">
          Frequently Bought
        </div>

        <div className="py-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {mostSellingCourses.slice(0, 4).map((course, i) => (
              <Course_Card
                course={course}
                key={course._id || i}
                Height={"h-[400px]"}
              />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Catalog