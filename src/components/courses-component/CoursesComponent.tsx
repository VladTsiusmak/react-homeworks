import {coursesArray} from "../../data/data.ts";
import {CourseComponent} from "../course-component/CourseComponent.tsx";

export const CoursesComponent = () => {
    return (
        <div>
            {
                coursesArray.map((course, index) => <CourseComponent key={index} course={course}/>)
            }
        </div>
    );
};
