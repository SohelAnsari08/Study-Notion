import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { fetchCourseCategories } from "../../../../services/operations/courseDetailsApi";
import { HiOutlineCurrencyRupee } from "react-icons/hi";
import ChipInput from "./ChipInput";
import RequirementField from "./RequirementField";
import { setCourse, setStep } from "../../../../slices/courseSlice";
import IconBtn from "../../../common/IconBtn";
import toast from "react-hot-toast";
import { COURSE_STATUS } from "../../../../utils/constants";
import { MdNavigateNext } from "react-icons/md"

const CourseInformation = () => {

    const {
        register,
        handleSubmit,
        setValue,
        getValues,
        formState: {errors},
    } = useForm();

    const dispatch = useDispatch();
    const {token} = useSelector( (state) => state.auth)
    const {course, editCourse} = useSelector( (state) => state.course);
    const [loading, setLoading] = useState(false);
    const [courseCategories, setCourseCategories] = useState([]);
    
    // API calling for course Category
    const getCategories = async() => {
            setLoading(true);
            const categories = await fetchCourseCategories();
            if(categories.length > 0){
                console.log("courseCategories:",categories);
                setCourseCategories(categories);
            }
            
            setLoading(false);
    }

    useEffect( () => {
        
        if (editCourse && course) {
            // console.log("data populated", editCourse)
            setValue("courseTitle", course.courseName)
            setValue("courseShortDesc", course.courseDescription)
            setValue("coursePrice", course.price)
            setValue("courseTags", course.tag)
            setValue("courseBenefits", course.whatYouWillLearn)
            setValue("courseCategory", course.category)
            setValue("courseRequirements", course.instructions)
            // setValue("courseImage", course.thumbnail)
        }

        getCategories();
    }, [])

    const isFormUpdated = () => {
        const currentValues = getValues();
        if(currentValues.courseTitle !== course.courseName ||
            currentValues.courseShortDesc !== course.courseDescription ||
            currentValues.coursePrice !== course.price  ||
            currentValues.courseTags !== course.tag  ||
            currentValues.courseBenefits !== course.whatYouWillLearn  ||
            currentValues.courseCategory !== course.category  ||
            currentValues.courseRequirements !== course.instructions 
        ){
            return true;
        }else{
            return false;
        }
    }

    // handle next button click
    const onSubmitHandeler = (data) => {

        if(editCourse) {

            if(isFormUpdated()){
                const currentValues = getValues();
                const formData = new FormData();

                formData.append("courseId", course._id);

                if(currentValues.courseTitle !== course.courseName){
                    formData.append("courseName", data.courseTitle);
                }

                if(currentValues.courseShortDesc !== course.courseDescription){
                    formData.append("courseDescription", data.courseShortDesc);
                }

                if(currentValues.coursePrice !== course.price){
                    formData.append("price", data.coursePrice);
                }

                if(currentValues.courseBenefits !== course.whatYouWillLearn){
                    formData.append("whatYouWillLearn", data.courseBenefits);
                }

                if(currentValues.courseCategory._id !== course.category._id){
                    formData.append("category", data.courseCategory);
                }

                if(currentValues.courseRequirements !== course.instructions.toString()){
                    formData.append("instructions", JSON.stringify(data.courseRequirements));
                }

                setLoading(true);
                // const result = await editCourseDetails(formData, token);
                const result = [];
                setLoading(false);
                if(result){
                    setStep(2);
                    dispatch(setCourse(result));
                }
            }else{
                toast.error("No Changes made to the form")
            }
            
            return;
        }

        // create a new course
        const formData = new FormData();
        formData.append("courseName", data.courseTitle);
        formData.append("courseDescription", data.courseShortDesc);
        formData.append("price", data.coursePrice);
        formData.append("tag", data.courseTags);
        formData.append("whatYouWillLearn", data.courseBenefits);
        formData.append("category", data.courseCategory);
        formData.append("instructions", data.courseRequirements);
        formData.append("status", COURSE_STATUS.DRAFT);

        setLoading(true);
        // const result = await addCourseDetails(formData, token);
        const result = [];
        if(result){
            setStep(2);
            dispatch(setCourse(result));
        }
        setLoading(false);
    }

    return(
        <form
            onSubmit={handleSubmit(onSubmitHandeler)}
            className="space-y-8 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6"
        >

            {/* Course Title */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5"  
                htmlFor="courseTitle" >
                    Course Title <sup className="text-pink-200">*</sup>
                </label>
                <input 
                    name="courseTitle"
                    id="courseTitle"   
                    placeholder="Enter Course Title"
                    {...register("courseTitle", {required: true})}
                    className="form-style w-full"
                />
                {
                    errors.courseTitle && (
                        <span className="ml-2 text-xs tracking-wide text-pink-200">
                            Course title is required
                        </span>
                    )
                }
            </div>


            {/* Course description */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5" htmlFor="courseShortDesc" >
                    Course Short Description <sup className="text-pink-200">*</sup>
                </label>
                <input 
                    name="courseShortDesc"
                    id="courseShortDesc"   
                    placeholder="Enter Description"
                    {...register("courseShortDesc", {required: true})}
                    className="form-style resize-x-none min-h-[130px] w-full"
                />
                {
                    errors.courseShortDesc && (
                        <span className="ml-2 text-xs tracking-wide text-pink-200">Course Description is required</span>
                    )
                }
            </div>
            
            {/* Course Price */}
            <div className="flex flex-col space-y-2">
                <lable className="text-sm text-richblack-5"  htmlFor="coursePrice" >
                    Course Price <sup className="text-pink-200">*</sup>
                    </lable>
                <div className="relative">
                    <input
                        id="coursePrice"
                        placeholder="Enter Course Price"
                        {...register("coursePrice", {
                        required: true,
                        valueAsNumber: true,
                        pattern: {
                            value: /^(0|[1-9]\d*)(\.\d+)?$/,
                        },
                        })}
                        className="form-style w-full !pl-12"
                    />
                    <HiOutlineCurrencyRupee className="absolute left-3 top-1/2 inline-block -translate-y-1/2 text-2xl text-richblack-400" />
                </div>
                {
                    errors.coursePrice && (
                        <span className="ml-2 text-xs tracking-wide text-pink-200">
                            Course Price is required
                        </span>
                    )
                }
            </div>

            {/* Course Category */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5" 
                htmlFor="courseCategory">
                    Course Category <sup className="text-pink-200">*</sup>
                </label>
                <select
                    name="courseCategory"
                    id="courseCategory"
                    {...register("courseCategory", {required: true})}
                    className="form-style w-full"
                >
                    <option value="" disabled>
                        Choose a Category
                    </option>
                    {
                        !loading  && courseCategories.map( (category, index) => (
                            <option key={index} value={category._id}>{category.name}</option>
                        ))
                        
                    }

                </select>
                {
                    errors.courseCategory && (
                        <span className="ml-2 text-xs tracking-wide text-pink-200">Category is Required</span>
                    )
                }
            </div>

            {/* Create a custom tags inout */}
            <ChipInput
                label="Tags"
                name="courseTags"
                placeholder="Enter tags and press enter"
                register={register}
                errors={errors}
                setValue={setValue}
                getValues={getValues}
            />

            {/* Course Thumnail */}

            {/* Benefits of Course */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5"  htmlFor="courseBenefits">
                    Benefits of the course <sup className="text-pink-200">*</sup> 
                </label>
                <textarea
                    name="courseBenefits"
                    id="courseBenefits"
                    cols={50}
                    rows={5}
                    {...register("courseBenefits", {required:true})}
                    placeholder="Enter benefits of the course"
                    className="form-style resize-x-none min-h-[130px] w-full"
                />
                {
                    errors.courseBenefits && (
                        <span className="ml-2 text-xs tracking-wide text-pink-200">
                            Course Benefits is required
                        </span>
                    )
                }
            </div>

            {/* Requirements and Instructions  */}
            <RequirementField 
                name="courseRequirements"
                label="Requirements/Instructions "
                register={register}
                errors={errors}
                setValue={setValue}
                getValues={getValues}
            />

            <div className="flex justify-end gap-x-2">
                {
                    editCourse && (
                        <button
                            onClick={ () => dispatch(setStep(2))}
                            disabled={loading}
                            className={`flex cursor-pointer items-center gap-x-2 rounded-md bg-richblack-300 py-[8px] px-[20px] font-semibold text-richblack-900`}
                        >
                            Continue Without Saving
                        </button>
                    )
                }

                <div className="flex gap-3 text-richblack-5 items-center ">
                    <IconBtn
                    disabled={loading}
                    text = {!editCourse ? "Next" : "Save Changes"}
                    />
                    <MdNavigateNext />
                </div>
            </div>


        </form>
    )
}

export default CourseInformation;

