import React from 'react';
import { createRoot } from 'react-dom/client'

                                        
class Car1 extends React.Component {
  constructor() {
    super();
    this.state = { color: "red" };
  }

  render() {
    return <h2>I am a {this.state.color} Car!</h2>;
  }
}

                                      
class Car extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      brand: "Ford",
      model: "Mustang",
      color: "red",
      year: 1964
    };
  }

  changeColor = () => {
    this.setState({ color: "blue" });
  }

  render() {
    return (
      <div>
        <h1>My {this.state.brand}</h1>
        <p>
          It is a {this.state.color} {this.state.model} 
          from {this.state.year}.
        </p>
        <button 
          type="button" 
          onClick={this.changeColor}
        >
          Change color
        </button>
      </div>
    );
  }
}

class Header extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  static getDerivedStateFromProps(props, state) {
    return {favoritecolor: props.favcol };
  }
  render() {
    return (
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
    );
  }
}

                                    
class Header1 extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  shouldComponentUpdate() {
    return true;
  }
  changeColor = () => {
    this.setState({favoritecolor: "blue"});
  }
  render() {
    return (
      <div>
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
      <button type="button" onClick={this.changeColor}>Change color</button>
      </div>
    );
  }
}

function Class(){
    return(
        <>
        {/* Example 1*/}
        <h1>Who lives in my Garage?</h1>
        <Car1 />

        {/* Example 2*/}
        <Car />

        {/* Example 3*/}
        <Header favcol="yellow"/>

        {/* Example 4*/}
        <Header1 />
        </>
    );
}

export default Class