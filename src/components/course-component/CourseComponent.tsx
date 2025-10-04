import type {ICourse} from "../../models/ICourse.ts";
import type {FC} from "react";
import './CourseComponent.css';

type CourseType = {
    course: ICourse;
}

export const CourseComponent: FC<CourseType> = ({course}) => {
    return (
        <div className={'wrapper'}>
            <h2 className='text-2xl font-bold'>{course.title}</h2>
            <p className='italic'>Duration: {course.monthDuration} month ({course.hourDuration} hours)</p>
            <ul>Modules:
                {course.modules.map((module, index) => (
                    <li key={index}>👍 {module}</li>
                ))}
            </ul>
        </div>
    )
}
