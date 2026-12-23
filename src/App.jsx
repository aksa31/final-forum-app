import RegisterPage from './pages/RegisterPage';
import { Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ThreadPage from './pages/ThreadPage';
import ThreadDetail from './pages/ThreadDetail';
import LeaderboardPage from './pages/LeaderboardPage';
import Navigation from './components/Navigation';
import { useDispatch, useSelector } from 'react-redux';
import { asyncUnsetAuthUser } from './states/authUser/action';
import Loading from './components/Loading';
// import './App.css'

function App() {
  const { authUser } = useSelector((states) => states);

  const dispatch = useDispatch();

  const onSignOut = () => {
    dispatch(asyncUnsetAuthUser());
  };

  if (authUser === null) {
    return (
      <>
        <Loading />
        <main>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </main>
      </>
    );
  }

  return (
    <>
      <Loading />
      <div className="app-container">
        <header>
          <Navigation authUser={authUser} signOut={onSignOut} />
        </header>
        <main>
          {/* <RegisterPage/> */}
          <Routes>
            <Route path="/" element={<ThreadPage onSignOut={onSignOut}/>} />
            <Route path="/threads/:id" element={<ThreadDetail />} />
            <Route path="/leaderboards" element={<LeaderboardPage />} />
            {/* <Route path="/threads" element={<ThreadPage />} /> */}
            {/* <Route path="/talks/:id" element={<DetailPage />} /> */}
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;
