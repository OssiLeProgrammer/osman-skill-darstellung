import React, { Component } from 'react';

class Laufbahn extends Component {
    state = {  } 
    render() { 
        return (
        <div className="LaufbahnClass">
            <div className="card myCard">
            <img src="./Martin.jpg" className="card-img-top" alt="..."/>
            <div className="card-body">
                <h5 className="card-title">Martin Luther</h5>
                <p className="card-text">Ich bin 2012-2016 in die Martin Luther Grundschule gegangen.</p>
            </div>
            </div>
            <div className="card myCard">
            <img src="./fvsgy.jpg" className="card-img-top" alt="..."/>
            <div className="card-body">
                <h5 className="card-title">Freiherr vom Stein</h5>
                <p className="card-text">Ich bin 2016-2025 in die Freiherr-vom-Stein Gymnasium gegangen.</p>
            </div>
            </div>
            <div className="card myCard">
            <img src="./thomas.jpeg" className="card-img-top" alt="..."/>
            <div className="card-body">
                <h5 className="card-title">Praktikum</h5>
                <p className="card-text">Im Jahr 2023 habe Ich ein Praktikum bei der Firma Thomas Magnete gemacht.</p>
            </div>
            </div>
        </div>);
    }
}
 
export default Laufbahn;