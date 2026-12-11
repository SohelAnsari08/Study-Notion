import React, { Fragment } from "react";
import { FaCheck } from "react-icons/fa";
import { useSelector } from "react-redux";
import CourseInformation from "./CourseInformation/CourseInformation";
import CourseBuilderForm from "./CourseBuilder/CourseBuilderForm";
import PublishCourse from "./PublishCourse";

const RenderSteps = () => {
    const { step } = useSelector((state) => state.course);

    const steps = [
        { id: 1, title: "Course Information" },
        { id: 2, title: "Course Builder" },
        { id: 3, title: "Publish" }
    ];

    return (
        <>
            <div className="flex flex-row">
                {steps.map((item) => (
                    // 2. Use Fragment with a key here
                    <Fragment key={item.id}>
                        <div className="flex flex-col items-center">
                            <div className={`${step === item.id ? 
                                "bg-yellow-900 border border-yellow-50 text-yellow-50" : 
                                "bg-richblack-800 border-richblack-700 text-richblack-300"} 
                                rounded-full px-3 py-1 text-lg`}>
                                {step > item.id ? <FaCheck className=" w-8 h-6 rounded-full bg-yellow-50 text-richblack-800" /> : <p>{item.id}</p>}
                            </div>
                        </div>
                        
                        {/* The dashed line */}
                        {item.id < steps.length && (
                            <div className={`${item.id<step ? "border-yellow-50" : " border-richblack-600"} border-dashed w-full mt-4 h-[1px] border`}></div>
                        )}
                    </Fragment>
                ))}
            </div>

            <div className="flex justify-between -ml-8 mt-2 text-sm">
                {steps.map((element) => (
                    <div key={element.id}>
                        <p className="text-richblack-5">{element.title}</p>
                    </div>
                ))}
            </div>
            <div className="mt-10"></div>
            {step === 1 && <CourseInformation />}
            {step === 2 && <CourseBuilderForm/>}
            {step === 3 && <PublishCourse/>}
        </>
    );
};

export default RenderSteps;