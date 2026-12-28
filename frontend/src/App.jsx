import { useEffect } from 'react';
import Home from './pages/Home';
import getUser from './features/getUser';
const App = () => {
useEffect(()=>{
  const getUserDetails = async()=>{
    await getUser()
  } 
  getUserDetails();

},[] )

  return (
    <div className='w-full min-h-screen bg-black '>
      <Home />
    </div>
  );
};

export default App;