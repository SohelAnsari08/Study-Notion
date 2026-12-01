import { useState, useEffect } from "react";
import { RxCross2 } from "react-icons/rx";

const ChipInput = ({label, name, placeholder, register, errors, setValue}) => {


    const [tag, setTag] = useState("");
    const [tagList, setTagList] = useState([]);


    useEffect ( () => {
        register(name, {
            required: true,
            validate: (value) => value.length > 0
        })
    },[]);


    const handleAddTag = (e) => {
        if(e.key === "Enter" && tag.trim() !== ""){
            setTagList([...tagList, tag]);
            setTag("");
        }
    }

    const handleRemoveTag = (index) => {
        setTagList(tagList.filter((_, i) => i !== index));
    }


    return(
        
        <div className="flex flex-col space-y-2">

            <label className="text-sm text-richblack-5" htmlFor={name}>
                {label}<sup>*</sup>
            </label>
            <div className="flex w-full flex-wrap gap-y-2">
                    <div className="flex w-full flex-wrap gap-y-2">
                        {
                            tagList.length > 0 && (
                                tagList.map( (tag, index) => (
                                    <div key={index} className="m-1 flex items-center rounded-full bg-yellow-400 px-2 py-1 text-sm text-richblack-5">
                                        <span>{tag}</span>
                                        <RxCross2 onClick={ () => handleRemoveTag(index)} />
                                    </div>
                                ))
                            )
                        }
                    </div>
                <input
                    name={name}
                    id={name}
                    placeholder={placeholder}
                    type="text"
                    className="form-style w-full"
                    value={tag}
                    onChange={ (e) => setTag(e.target.value)}
                    onKeyDown={handleAddTag}
                    
                />

            </div>
            {
                errors[name] && (
                    <span className="ml-2 text-xs tracking-wide text-pink-200">
                        {label} is required
                    </span>
                )
            }

            


        </div>
    )
}

export default ChipInput;


