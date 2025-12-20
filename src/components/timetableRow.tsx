import React from 'react';
import TimetableCard from './lessonCard';

import type {Lesson} from '../types/lesson.ts'


interface Hour{
    id:number;
    start:string;
    end:string;
}

interface Props{
    hour:Hour;
    nRow:number;
    lessons:Lesson[];
}

const TimetableRow: React.FC<Props> = ({hour, nRow, lessons}, ) => {
  return (
    <tr>
        <td className='timetable__table__hour'><div>{hour["start"]}</div><div>{hour["end"]}</div></td>
        {lessons.map((lesson, index)=>(
        lesson.length !== -1? (

        <td key={`item-${(nRow+1)}${(index+1)}`} rowSpan={lesson.length === 0 ? 1 : lesson.length} className='timetable__card__box'>
            <TimetableCard
            nHour={hour["id"]}
            empty={lesson.length === 0}
            displayDetails={true}
            data={lesson}
            />
        </td>) : (null)
        ))}
    </tr>
  );
};

export default TimetableRow;