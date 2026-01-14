import './App.css';
import {createBrowserRouter , RouterProvider} from "react-router-dom"
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

const router = createBrowserRouter([
  {
    path : "/",
    element : <Login/>
  },
  {
    path : "/register",
    element : <Register/>
  },
  {
    path : "/dashboard",
    element : <Dashboard/>
  }
])

function App() {
  return (
    <div className="App">
      <RouterProvider router={router}/>
    </div>
  );
}

export default App;
