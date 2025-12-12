export interface Lesson{
    id:number;
    day:number;
    hour:number;
    length:number;
    start:string;
    end:string;
    syllabusID:number;
    syllabus:string;
    lessonGroup:string;
    lessonType:string;
    lessonTypeFull:string;
    week:string;
    lecturer:string;
    lecturerLink:string;
    hall:string;
    hallLink:string;
    altName:string;
    color:string;
}

export const DEFAULT_LESSON_VALUES: Lesson = {
    id: -1,
    day: 0,
    hour: 0,
    length: 1,
    start: "00:00",
    end: "00:00",
    syllabusID: -1,
    syllabus: "N/A",
    lessonGroup: "N/A",
    lessonType: "N/A",
    lessonTypeFull: "N/A",
    week: "All",
    lecturer: "N/A",
    lecturerLink: "",
    hall: "N/A",
    hallLink: "",
    altName: "",
    color: "#000000"
};

export function lessonGenerator(data: Partial<Lesson> = {}): Lesson {
    return {
        ...DEFAULT_LESSON_VALUES,
        ...data
    };
}