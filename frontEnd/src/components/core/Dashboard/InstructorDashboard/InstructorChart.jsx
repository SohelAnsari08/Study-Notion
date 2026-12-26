
import { useMemo, useState } from "react"
import { Chart, registerables } from "chart.js"
import { Pie } from "react-chartjs-2"

Chart.register(...registerables)

export default function InstructorChart({ courses = [] }) {
  const [currChart, setCurrChart] = useState("students")

  const chartColors = [
    "#22C55E",
    "#A3E635",
    "#3B82F6",
    "#F97316",
    "#A855F7",
    "#EC4899",
    "#06B6D4",
  ]

  // Prepare chart data
  const chartData = useMemo(() => {
    const labels = courses.map((course) => course.courseName)

    const studentsData = courses.map(
      (course) => course.studentEnrolled?.length || 0
    )

    const incomeData = courses.map(
      (course) =>
        (course.studentEnrolled?.length || 0) *
        Number(course.price || 0)
    )

    return {
      students: {
        labels,
        datasets: [
          {
            data: studentsData,
            backgroundColor: chartColors,
            borderColor: "#161D29",
            borderWidth: 3,
            hoverOffset: 12,
          },
        ],
      },
      income: {
        labels,
        datasets: [
          {
            data: incomeData,
            backgroundColor: chartColors,
            borderColor: "#161D29",
            borderWidth: 3,
            hoverOffset: 12,
          },
        ],
      },
    }
  }, [courses])

  // Chart options
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#838894",
          padding: 20,
          boxWidth: 12,
          boxHeight: 12,
          usePointStyle: true,
          pointStyle: "rect",
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: "#000814",
        titleColor: "#FFFFFF",
        bodyColor: "#C5C7D4",
        padding: 12,
        callbacks: {
          label: (context) => {
            const value = context.raw
            return currChart === "income"
              ? ` Income: Rs. ${value.toLocaleString("en-IN")}`
              : ` Students: ${value}`
          },
        },
      },
    },
  }

  const activeData = chartData[currChart]

  const hasData = activeData.datasets[0].data.some(
    (value) => value > 0
  )

  return (
    <div className="flex min-w-0 flex-1 flex-col rounded-xl bg-richblack-800 p-6 shadow-md">

      {/* Heading */}
      <div className="mb-5">
        <h2 className="text-lg font-bold text-richblack-5">
          Visualize
        </h2>
        <p className="mt-1 text-sm text-richblack-300">
          Course performance overview
        </p>
      </div>

      {/* Chart Toggle */}
      <div className="mb-5 flex w-fit items-center gap-2 rounded-lg bg-richblack-900 p-1">
        <button
          onClick={() => setCurrChart("students")}
          className={`rounded-md px-4 py-2 text-sm font-semibold transition-all duration-200 ${
            currChart === "students"
              ? "bg-richblack-700 text-yellow-50 shadow"
              : "text-richblack-300 hover:text-richblack-5"
          }`}
        >
          Students
        </button>

        <button
          onClick={() => setCurrChart("income")}
          className={`rounded-md px-4 py-2 text-sm font-semibold transition-all duration-200 ${
            currChart === "income"
              ? "bg-richblack-700 text-yellow-50 shadow"
              : "text-richblack-300 hover:text-richblack-5"
          }`}
        >
          Income
        </button>
      </div>

      {/* Chart Area */}
      <div className="relative flex min-h-[280px] flex-1 items-center justify-center">

        {hasData ? (
          <div className="h-[320px] w-full max-w-[480px]">
            <Pie
              data={activeData}
              options={options}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center">
            <p className="text-lg font-semibold text-richblack-50">
              No Data Available
            </p>
            <p className="mt-2 text-sm text-richblack-300">
              {currChart === "students"
                ? "No students have enrolled in your courses yet."
                : "No income data is available yet."}
            </p>
          </div>
        )}

      </div>
    </div>
  )
}
