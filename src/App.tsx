import { useState, useEffect, useRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSliders, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'; // Dodano strzałki
import TimetableRow from './components/timetableRow';
import Cookies from 'js-cookie';

import { lessonGenerator, type Lesson } from './types/lesson.ts'

import CustomDropdown from './components/CustomDropdown';

// --- NOWY HOOK DO SZEROKOŚCI OKNA ---
const useWindowSize = () => {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return width;
};

interface UserSettings {
  field: string;
  week: string;
  lab: string;
  klab: string;
  jang: string;
  [key: string]: string;
}

function App() {
  const [hours, setHours] = useState([])
  const [timetableData, setTimetableData] = useState([])
  const [vMap, setVMap] = useState<(Lesson)[][]>([]);
  const [fields, setFields] = useState([])
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [colors, setColors] = useState([])

  // --- NOWE STANY DLA MOBILE ---
  const windowWidth = useWindowSize();
  const isMobile = windowWidth < 800;
  const [activeDay, setActiveDay] = useState(0); // 0 = Poniedziałek, 4 = Piątek
  
  // Zmienne do obsługi swipe
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const daysNames = ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek"];

  const defaultSettings = {
    field: "11k1",
    week: "auto",
    lab: "1",
    klab: "1",
    jang: "All"
  };

  const [settings, setSettings] = useState<UserSettings>(() => {
    const savedCookie = Cookies.get('user_settings');
    if (savedCookie) {
      try {
        let json = JSON.parse(savedCookie)
        json["week"] = defaultSettings["week"]
        return json;
      } catch (error) {
        return defaultSettings;
      }
    }
    return defaultSettings;
  });

  useEffect(() => {
    Cookies.set('user_settings', JSON.stringify(settings), { expires: 365 });
  }, [settings]);


  const weekType = [
    { name: "auto", value: "Automatycznie", short: "A" },
    { name: "n", value: "Nieparzysty", short: "N" },
    { name: "p", value: "Parzysty", short: "P" },
  ]
  const lab = [
    { name: "1", value: "1" },
    { name: "2", value: "2" },
    { name: "3", value: "3" },
    { name: "4", value: "4" },
    { name: "5", value: "5" },
  ]
  const klab = [
    { name: "1", value: "1" },
    { name: "2", value: "2" },
    { name: "3", value: "3" },
    { name: "4", value: "4" },
    { name: "5", value: "5" },
  ]
  const jang = [
    { name: "C2", value: "C2" },
    { name: "C1", value: "C1" },
    { name: "B2", value: "B2" },
    { name: "All", value: "Wszyscy" }
  ]

  useEffect(() => {
    const loadData = async () => {
      try {
        const baseUrl = "https://planzajecpk.app/api2/";
        const timetable = `timetable/${settings["field"]}?changes=true&week=${settings["week"]}&lab=${settings["lab"]}&klab=${settings["klab"]}&jang=${settings["jang"]}`
        const [hoursRes, timetableRes, colorsRes, fieldsRes] = await Promise.all([
          fetch(`${baseUrl}hours`),
          fetch(`${baseUrl}${timetable}&merge=true`),
          fetch(`${baseUrl}colors`),
          fetch(`${baseUrl}available_fields`)
        ])

        if (!hoursRes.ok) throw new Error(`Error while loading hours`);
        if (!timetableRes.ok) throw new Error(`Error while loading timetable`);
        if (!colorsRes.ok) throw new Error(`Error while loading colors`);
        if (!fieldsRes.ok) throw new Error(`Error while loading fields`);

        const [hoursData_, timetableData_, colorsData_, fieldsData_] = await Promise.all([
          hoursRes.json(),
          timetableRes.json(),
          colorsRes.json(),
          fieldsRes.json()
        ])

        setHours(hoursData_);
        setTimetableData(timetableData_);
        setColors(colorsData_);
        setFields(fieldsData_);
      } catch (e) {
        console.error(e);
      }
    }
    loadData();
  }, [settings])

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
        t.push(lessonGenerator({ id: -1, day: j + 1, hour: i + 1, length: 0 }));
      }
      tab.push(t);
    }

    timetableData.forEach((el: Lesson) => {
      if (tab[el["hour"] - 1]) {
        tab[el["hour"] - 1][el["day"] - 1] = el;
        // Zabezpieczenie przed brakiem koloru w tablicy colors
        if (colors && colors[0] && colors[0][el["color"]]) {
            tab[el["hour"] - 1][el["day"] - 1]["color"] = colors[0][el["color"]]["name"];
        }

        if (el["length"] > 1) {
          for (let i = 1; i < el["length"]; i++) {
            if (tab[el["hour"] + i - 1]) {
              tab[el["hour"] + i - 1][el["day"] - 1] = lessonGenerator({ id: -1, length: -1 });
            }
          }
        }
      }
    });

    setVMap(tab);
  }, [timetableData, colors]);

  function findInJson(value: string | number, key: string | number, tab: any[]) {
    for (let i = 0; i < tab.length; i++) {
      if (tab[i][key] === value) {
        return tab[i];
      }
    }
    return null
  }

  const handleCloseModal = () => {
    setIsSettingsOpen(false);
  }

  // --- LOGIKA SWIPE ---
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    // POPRAWKA: Ustawiamy endX na taką samą wartość jak startX przy dotknięciu.
    // Dzięki temu, jeśli użytkownik tylko kliknie (nie przesunie palca),
    // dystans wyniesie 0 i dzień się nie zmieni.
    touchEndX.current = e.targetTouches[0].clientX; 
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  }

  const handleTouchEnd = () => {
    if (!isMobile) return;
    
    // Obliczamy dystans
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    // Jeśli dystans jest mniejszy niż 50px (np. zwykłe kliknięcie lub lekkie drgnięcie),
    // nic nie rób.
    
    // Swipe w lewo (następny dzień) -> palec idzie w lewo, wartość X maleje (Start > End)
    if (distance > minSwipeDistance) {
      changeDay(1);
    }
    // Swipe w prawo (poprzedni dzień) -> palec idzie w prawo, wartość X rośnie (Start < End)
    if (distance < -minSwipeDistance) {
        changeDay(-1);
    }
  }

  const changeDay = (direction: number) => {
    setActiveDay(prev => {
        const nextDay = prev + direction;
        if(nextDay < 0) return 0;
        if(nextDay > 4) return 4;
        return nextDay;
    });
  }

  return (
    <>
      <div className='header' >
        <div className='header__title' >plan zajęć pk</div>
        <div className="header__menu">
          <div className="header__menu__info">
            <div className="header__menu__info__title">{settings.field}</div>
            <div className="header__menu__info__divider"></div>
            <div className="header__menu__info__subtitle">week -&nbsp;<p>{findInJson(settings.week, "name", weekType)?.short}</p></div>
          </div>

          <div className="header__menu__settings" onClick={() => setIsSettingsOpen(prev => !prev)}>
            <FontAwesomeIcon className='header__menu__settings__icon' icon={faSliders} />
          </div>
        </div>
      </div>
      <div className="siteBody">
        <div 
            className="timetable"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
          <table className='timetable__table'>
            <thead>
              <tr>
                {isMobile ? (<th></th>):(<th>Godzina</th>)}
                {isMobile ? (
                      <th className='mobile-day'>
                        <div onClick={() => changeDay(-1)} style={{opacity: activeDay === 0 ? 0.2 : 1, padding: '10px'}}>
                          <FontAwesomeIcon icon={faChevronLeft}/>
                        </div>
                        {daysNames[activeDay]}
                        <div onClick={() => changeDay(1)} style={{opacity: activeDay === 4 ? 0.2 : 1, padding: '10px'}}>
                          <FontAwesomeIcon icon={faChevronRight}/>
                        </div>
                      </th>
                ) : (
                    // Wersja Desktop: Wszystkie dni
                    <>
                        <th>Poniedziałek</th>
                        <th>Wtorek</th>
                        <th>Środa</th>
                        <th>Czwartek</th>
                        <th>Piątek</th>
                    </>
                )}
              </tr>
            </thead>
            <tbody>
              {
                vMap.map((row, index) => {
                    // Logika wyboru lekcji dla wiersza
                    let lessonsToRender = row;

                    if (isMobile) {
                        // Jeśli mobile, tworzymy nową tablicę zawierającą TYLKO lekcję z aktywnego dnia
                        // Dzięki temu TimetableRow wyrenderuje tylko 1 kolumnę danych
                        lessonsToRender = [row[activeDay]];
                    }

                    return (
                        <TimetableRow 
                            key={index} 
                            hour={hours[index]} 
                            nRow={index} 
                            lessons={lessonsToRender} 
                        />
                    )
                })
              }
            </tbody>
          </table>
        </div>

        {/* --- MODAL (Bez zmian) --- */}
        <div
          className={`modal settings ${isSettingsOpen ? 'is-open' : 'is-closed'}`}
          onClick={handleCloseModal}
        >
          <div className="modal__body" onClick={(e) => e.stopPropagation()}>
            <CustomDropdown
              title='Kierunek'
              data={fields}
              currentValue={settings.field}
              onChange={(newValue) => setSettings(prev => ({ ...prev, field: newValue }))}
            />
            <CustomDropdown
              title='Tydzień'
              data={weekType}
              currentValue={settings.week}
              onChange={(newValue) => setSettings(prev => ({ ...prev, week: newValue }))}
            />
            <CustomDropdown
              title='Laboratoria'
              data={lab}
              currentValue={settings.lab}
              onChange={(newValue) => setSettings(prev => ({ ...prev, lab: newValue }))}
            />
            <CustomDropdown
              title='Labolatoria Komputerowe'
              data={klab}
              currentValue={settings.klab}
              onChange={(newValue) => setSettings(prev => ({ ...prev, klab: newValue }))}
            />
            <CustomDropdown
              title='Język Angielski'
              data={jang}
              currentValue={settings.jang}
              onChange={(newValue) => setSettings(prev => ({ ...prev, jang: newValue }))}
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default App