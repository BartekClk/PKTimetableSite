import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook, faClock, faLocationDot, faUser } from '@fortawesome/free-solid-svg-icons';

import type {Lesson} from '../types/lesson.ts'

// interface Color{
  
// }

interface cardProps{
    nHour?:number;
    empty?:boolean;
    displayDetails?:boolean;
    data?:Lesson;
    // colors:
}

const TimetableCard: React.FC<cardProps> = ({nHour, empty, displayDetails, data}, ) => {
  displayDetails;
  if(!empty){
    // data?.
    // displayDetails
  }
  if(empty==true){
    return (<></>);
  }else if(empty==false){
  return (
          <div className={"timetable__card timetable__card--height-2"+" timetable__card--"+(data?.color == "" ? "primary":data?.color)}>
            <div className="timetable__card__content">
              <div className="timetable__card__content__title">{data?.syllabus}</div>
              <div className="timetable__card__content__subtitle">
                <div className={"timetable__card__content__subtitle__hall"+data?.hall == "" ? " dNone":""}>{data?.hall}&nbsp;</div>
                <div className="timetable__card__content__subtitle__type">{data?.lessonType} {data?.lessonGroup}</div>
              </div>
            </div>
            <div className={"timetable__card__details"}>
              <div className="timetable__card__details__border"></div>
              <div className="timetable__card__details__bg"></div>
              <div className="timetable__card__details__content">
                  <div>
                      <div className={"timetable__card__details__content__detail"+(data?.lessonType == "" ? " dNone":"")}>
                          <div>
                          <FontAwesomeIcon className='timetable__card__details__content__icon' icon={faBook}/>
                          <div>&nbsp;{data?.lessonType}</div>
                          </div>
                      </div>
                      <div className={"timetable__card__details__content__detail__spacer"+(data?.lessonType == "" ? " dNone":"")}></div>
                      <div className="timetable__card__details__content__detail">
                          <div>
                          <FontAwesomeIcon className='timetable__card__details__content__icon' icon={faClock}/>
                          <div>&nbsp;{data?.start}&nbsp;-&nbsp;{data?.end}&nbsp;&nbsp;G-{nHour}</div>
                          </div>
                      </div>
                  </div>
                <div className="timetable__card__details__content__detail">
                  <a href={data?.hallLink} className={data?.hall ? data?.hall:"dNone"}>
                    <FontAwesomeIcon className='timetable__card__details__content__icon' icon={faLocationDot}/>
                    <div>&nbsp;{data?.hall}</div>
                  </a>
                  <a href={data?.lecturerLink} className={data?.lecturer ? data.lecturer:"dNone"}>
                    <div>{data?.lecturer}&nbsp;</div>
                    <FontAwesomeIcon className='timetable__card__details__content__icon' icon={faUser}/>
                  </a>
                </div>
              </div>
            </div>
          </div>
    );
  }
};

export default TimetableCard;