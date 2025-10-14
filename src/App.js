import React, { Component } from 'react';
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import Laufbahn from './Components/Laufbahn';
import Projekte from './Components/Projekte';
import Qualifikationen from './Components/Qualifikationen';



class App extends Component {
    constructor(props) {
        super(props);
        window.__inital__ = true;
    }
    state = { 
        currentState: "home",
     }
    changeState = (wishedState) => {
        this.setState({currentState: wishedState});
    }
    returnSite() {
        switch(this.state.currentState) {
            case "home":
                return <Home/>;
            case "Laufbahn":
                return <Laufbahn/>;
            case "Projekte":
                return <Projekte/>;
            case "Qualifikationen":
                return <Qualifikationen/>;
            default:
                alert(404);
                break;
        }
    }
    render() { 
        return (
            <div>
                <Navbar parentSetter={(wishedState) => {this.changeState(wishedState)}}/>
                {this.returnSite()}
            </div>
        );
    }
}
 
export default App;
