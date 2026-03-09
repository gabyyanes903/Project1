import CardList from './components/CardList.jsx';

const App = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Travel Inspiration Board</h1>
        <p>Discover beautiful destinations around the world and get inspired for your next adventure.</p>
      </header>

      <main>
        <CardList />
      </main>
    </div>
  );
};

export default App;