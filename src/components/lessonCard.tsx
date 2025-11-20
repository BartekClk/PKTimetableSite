import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook, faClock, faLocationDot, faUser } from '@fortawesome/free-solid-svg-icons';

interface cardProps{
    title:string;
    span:number;
    start:string;
    end:string;
    nHour:string;
    color?:string;
    hall?:string;
    type?:string;
    lecturer?:string;
    group?:string;
    displayDetails?:string;
}

const TimetableCard: React.FC<cardProps> = ({title, hall, type, start, end, nHour, group=undefined, color='primary', lecturer=undefined,span=undefined, displayDetails=""}, ) => {
  return (
    <td rowSpan={span?span:1} className='timetable__card__box'>
        <div className={"timetable__card timetable__card--height-2"+" timetable__card--"+color}>
          <div className="timetable__card__content">
            <div className="timetable__card__content__title">{title}</div>
            <div className="timetable__card__content__subtitle">
              <div className={"timetable__card__content__subtitle__hall"+hall ? hall:" dNone"}>{hall}&nbsp;</div>
              <div className="timetable__card__content__subtitle__type">{type} {group?group:""}</div>
            </div>
          </div>
          <div className={"timetable__card__details "}>
            <div className="timetable__card__details__border"></div>
            <div className="timetable__card__details__bg"></div>
            {/* <div className={"timetable__card__details__bgfiller"+"--"+color+" timetable__card__details__bgfiller"}></div> */}
            <div className="timetable__card__details__content">
                <div>
                    <div className="timetable__card__details__content__detail">
                        <div>
                        <FontAwesomeIcon className='timetable__card__details__content__icon' icon={faBook}/>
                        <div>&nbsp;{type}</div>
                        </div>
                    </div>
                    <div className="timetable__card__details__content__detail__spacer"></div>
                    <div className="timetable__card__details__content__detail">
                        <div>
                        <FontAwesomeIcon className='timetable__card__details__content__icon' icon={faClock}/>
                        <div>&nbsp;{start}&nbsp;-&nbsp;{end}&nbsp;&nbsp;G-{nHour}</div>
                        </div>
                    </div>
                </div>
              <div className="timetable__card__details__content__detail">
                <a href="" className={hall ? hall:"dNone"}>
                  <FontAwesomeIcon className='timetable__card__details__content__icon' icon={faLocationDot}/>
                  <div>&nbsp;{hall}</div>
                </a>
                <a href="" className={lecturer ? lecturer:"dNone"}>
                  <div>{lecturer}&nbsp;</div>
                  <FontAwesomeIcon className='timetable__card__details__content__icon' icon={faUser}/>
                </a>
              </div>
            </div>
          </div>
        </div>
    </td>
  );
};

export default TimetableCard;