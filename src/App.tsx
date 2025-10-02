import React from 'react';
import Header from './components/Header';
import Carousel from './components/Carousel';
import Leadership from './components/Leadership';
import History from './components/History';
import Teams from './components/Teams';
import Realizations from './components/Realizations';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Carousel />
        <Leadership />
        <History />
        <Teams />
        <Realizations />
      </main>
      <Footer />
    </div>
  );
}

export default App;