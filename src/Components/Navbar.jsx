import React, { Component } from 'react';
import './components.css'

class Navbar extends Component {
    state = { 
     }
    render() { 
        return (
            <nav className="myNavbar navbar navbar-dark bg-dark">
                <a className="navbar-brand nav-link" onClick={()=> {this.props.parentSetter('home')}}>Home</a>
                <a className="navbar-brand nav-link" onClick={()=> {this.props.parentSetter('Laufbahn')}}>Laufbahn</a>
                <a className="navbar-brand nav-link" onClick={()=> {this.props.parentSetter('Qualifikationen')}}>Qualifikationen</a>
                <a className="navbar-brand nav-link" onClick={()=> {this.props.parentSetter('Projekte')}}>Beispiel Projekte</a>
          </nav>
        );
    }
}
 
export default Navbar;