import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSliders, faBook, faClock, faLocationDot, faUser} from '@fortawesome/free-solid-svg-icons';
import TimetableCard from './components/lessonCard';

function App() {
  const [count, setCount] = useState(0)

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
          <div className="header__menu__settings">
            <FontAwesomeIcon className='header__menu__settings__icon' icon={faSliders}/>
          </div>
        </div>
      </div>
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
            <tr>
              <td className='timetable__table__hour'><div>7:30</div><div>8:15</div></td>
              <TimetableCard 
              title='Programowanie proceduralne'
              span={1}
              start='7:30'
              end='9:00'
              nHour='1'
              hall='C04'
              type='Wykład'
              color='primary'
              />
              <TimetableCard 
              title='Wprowadzenie do fizyki'
              span={2}
              start='7:30'
              end='9:00'
              nHour='1'
              hall='C04'
              type='Wykład'
              color='danger'
              />
              <TimetableCard 
              title='Programowanie proceduralne'
              span={1}
              start='7:30'
              end='8:15'
              nHour='1'
              hall='C04'
              type='Lab. Komp.'
              group='1'
              color='success'
              />
              <TimetableCard 
              title='Algebra liniowa i geometria analityczna'
              span={2}
              start='8:15'
              end='9:00'
              nHour='1'
              hall='A124'
              type='Wykład'
              color='info'
              />
            </tr>
            <tr>
              <td className='timetable__table__hour'><div>8:15</div><div>9:00</div></td>
              <td></td>
              <td></td>
              <TimetableCard 
              title='Algebra liniowa i geometria analityczna'
              span={1}
              start='8:15'
              end='9:00'
              nHour='1'
              hall='A124'
              type='Wykład'
              color='warning'
              />
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}

export default App
