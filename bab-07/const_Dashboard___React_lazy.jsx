const Dashboard = React.lazy(() =>
  import('./pages/Dashboard'));
const Inventori = React.lazy(() =>
  import('./pages/Inventori'));

function App() {
  return (<Suspense fallback={<Spinner/>}>
    <Routes>
      <Route path="/"
        element={<Dashboard/>}/>
      <Route path="/inventori"
        element={<Inventori/>}/>
    </Routes></Suspense>);}
