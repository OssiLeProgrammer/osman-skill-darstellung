import React, { Component } from 'react';

class Qualifikationen extends Component {
    state = {  }
    changeImg = (newSrc) => {
        var myImg = document.getElementById('mimg');
        myImg.src = newSrc;
    };
    render() { 
        return (
        <div className="Qualis">
            <ul className="list-group w-auto">
                <li className="list-group-item" onClick={()=>{this.changeImg("10.jpeg")}}>1. 10 Finger Schreiben</li>
                <li className="list-group-item" onClick={()=>{this.changeImg("Abi.jpeg")}}>2. Hoschulreife - Abitur</li>
                <li className="list-group-item" onClick={()=>{this.changeImg("cpp.png")}}>3. Feste Programmierkentnisse (Python, JS, C/C++)</li>
                <li className="list-group-item" onClick={()=>{this.changeImg("frank.jpeg")}}>4. Deutsch, Englisch, Französich</li>
            </ul>
            <img id="mimg" src="./Abi.jpeg" className="img-fluid" alt="..."></img>
        </div>);
    }
}
 
export default Qualifikationen;