import React, { Component } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import { Header, Footer, Container } from './components/index.js';
import { Home, Profile } from './Pages/index';


class App extends Component {
    render() {
        return (
            <>
                <Router>
                    <Header />
                    <Container>
                        <Routes>
                            <Route path='/' element={<Home />}/>
                            <Route path='/profile' element={<Profile />}/>
                        </Routes>
                    </Container>
                    <Footer />
                </Router>
            </>
        );
    }
}

export default App;