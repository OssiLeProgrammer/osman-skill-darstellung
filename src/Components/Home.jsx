import React, { Component } from 'react';

class Home extends Component {
    state = { 
    }
    render() { 
        return (
            <div className="Home">
                <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>
                <div className="carousel-inner">
                    <div className="carousel-item active">
                    <img src="./Betzdorf.jpeg" className="d-block w-100" alt="..."/>
                    <div className="carousel-caption d-none d-md-block">
                        <p className="h3">Betzdorf</p>
                        <p className="h3">Ich komme aus Betzdorf an der Sieg in Rheinland Pfalz.</p>
                    </div>
                    </div>
                    <div className="carousel-item">
                    <img src="./Ich.jpg" className="d-block w-100 h-100" alt="..."/>
                    <div className="carousel-caption d-none d-md-block">
                        <p className="h3">Das bin Ich</p>
                    </div>
                    </div>
                    <div className="carousel-item">
                    <img src="./bg.jpg" className="d-block w-100" alt="..."/>
                    <div className="carousel-caption d-none d-md-block">
                        <p className="h3">FVSGY</p>
                        <p className="h3">Das ist die Schule, wo Ich war</p>
                    </div>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
                </div>
                <p className="h3 mainHeading">Meine Daten</p>
                <ul className="list-group dataList">
                    <li className="list-group-item"><p className="h3">Name   :  Osman Korkusuz</p></li>
                    <li className="list-group-item"><p className="h3">Alter  :  18 Jahre</p></li>
                    <li className="list-group-item"><p className="h3">PSTLZ  :  57518 Betzdorf</p></li>
                    <li className="list-group-item"><p className="h3">Adresse:  Maisenweg 14</p></li>
                </ul>
            </div>
          );
    }
}
 
export default Home;