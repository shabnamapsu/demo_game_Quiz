import { useNavigate } from 'react-router-dom';
import style from "./App.module.css";

function Homepage() {
  const navigate = useNavigate();

  return (
    <>
      <div className={style.maincontainer}>
        <div className={style.box}>
          JAVA SCRIPT QUIZ GAME
        </div>
        <div className={style.container}>
          <button className={style.level1} onClick={() => navigate("/levelA")}>Easy</button>
          <button className={style.level2} onClick={() => navigate("/levelB")}>Medium</button>
          <button className={style.level3} onClick={() => navigate("/levelC")}>Hard</button>
        </div>
      </div>
    </>
  );
}

export default Homepage;
