import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSliders} from '@fortawesome/free-solid-svg-icons';
import TimetableRow from './components/timetableRow';

import {lessonGenerator, type Lesson} from './types/lesson.ts'

function App() {
  const [hours, setHours] = useState([])
  const [timetableData, setTimetableData] = useState([])
  const [vMap, setVMap] = useState<(Lesson)[][]>([]);
  
  const [settings, setSettings] = useState({
    field:"11k1",
    week:"auto",
    lab:1,
    klab:1
  })

  const [colors, setColors] = useState([])

  useEffect(()=>{
    const loadData = async()=>{
      try{
        const baseUrl = "http://planzajecpk.app/api2/";
        const timetable = `timetable/${settings["field"]}?week=${settings["week"]}&lab=${settings["lab"]}&klab=${settings["klab"]}`
        const [hoursRes, timetableRes, colors] = await Promise.all([
          fetch(`${baseUrl}hours`),
          fetch(`${baseUrl}${timetable}&merge=true`),
          fetch(`${baseUrl}colors`)
        ])

        if (!hoursRes.ok) throw new Error(`Error while loading hours: ${hoursRes.status}, ${hoursRes.statusText}`);
        if (!timetableRes.ok) throw new Error(`Error while loading timetable: ${timetableRes.status}, ${timetableRes.statusText}`);
        if (!colors.ok) throw new Error(`Error while loading colors: ${colors.status}, ${colors.statusText}`);

        const [hoursData_, timetableData_, colorsData_] = await Promise.all([
          hoursRes.json(),
          timetableRes.json(),
          colors.json()
        ])

        setHours(hoursData_);
        setTimetableData(timetableData_);
        setColors(colorsData_);
      }catch (e){
        console.error(e);
      }
    }
    loadData();
  },[settings])

  useEffect(() => {
      let tab: (Lesson)[][] = []; 
      
      let maxLesson = 0;
      timetableData.forEach((el: Lesson) => {
        let l = el["hour"] + el["length"] - 1;
        if (maxLesson < l) maxLesson = l;
      });

      for (let i = 0; i < maxLesson; i++) {
        let t: Lesson[] = [];
        for (let j = 0; j < 5; j++) {
          t.push(lessonGenerator({id:-1, day:j+1, hour:i+1, length:0}));
        }
        tab.push(t);
      }

      timetableData.forEach((el: Lesson) => {
        if(tab[el["hour"] - 1]) {
            tab[el["hour"] - 1][el["day"] - 1] = el;
            tab[el["hour"] - 1][el["day"] - 1]["color"] = colors[0][el["color"]]["name"];
            
            if (el["length"] > 1) {
              for (let i = 1; i < el["length"]; i++) {
                if(tab[el["hour"] + i - 1]) {
                    tab[el["hour"] + i - 1][el["day"] - 1] = lessonGenerator({id:-1, length:-1});
                }
              }
            }
        }
      });

      setVMap(tab);
  }, [timetableData, colors]);

  // logs
  useEffect(()=>{
    if(colors!=undefined){
      // console.log(colors);
    }
  },[colors])
  // console.log(lessons)


  return (
    <>
      <div className='header' >
        <div className='header__title' >plan zajęć pk</div>
        <div className="header__menu">
          <div className="header__menu__info">
            <div className="header__menu__info__title">11K1</div>
            <div className="header__menu__info__divider"></div>
            <div className="header__menu__info__subtitle">week -&nbsp;<p>a</p></div>
          </div>
          <div className="header__menu__settings" onClick={()=>{setSettings(prev =>({
            ...prev,
            field:"11k2"
          }));}}>
            <FontAwesomeIcon className='header__menu__settings__icon' icon={faSliders}/>
          </div>
        </div>
      </div>
      <div className="siteBody">
        <div className="timetable">
          <table className='timetable__table'>
            <thead>
              <tr>
                <th>Godzina</th>
                <th>Poniedziałek</th>
                <th>Wtorek</th>
                <th>Środa</th>
                <th>Czwartek</th>
                <th>Piątek</th>
              </tr>
            </thead>
            <tbody>
              {
                vMap.map((row, index)=>{
                  return <TimetableRow key={index} hour={hours[index]} nRow={index} lessons={row}></TimetableRow>
                })
              }
            </tbody>
          </table>
        </div>
        <div className='modal settings'>
          <div className="modal__body"></div>
        </div>
      </div>
    </>
  )
}

export default App
