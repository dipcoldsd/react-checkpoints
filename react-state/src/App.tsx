import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: "dipcold",
        bio: "Full-stack developer passionate about React",
        imgSrc: "https://via.placeholder.com/200",
        profession: "Software Engineer",
      },
      shows: false,
      timeInterval: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      // ✅ Use functional setState to avoid stale state
      this.setState(prevState => ({
        timeInterval: prevState.timeInterval + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState(prevState => ({ shows: !prevState.shows }));
  };

  render() {
    const { Person, shows, timeInterval } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        <h3>Time since component mounted: {timeInterval} seconds</h3>

        {shows && (
          <div>
            <img src={Person.imgSrc} alt={`${Person.fullName}'s profile`} />
            <h2>{Person.fullName}</h2>
            <p>{Person.bio}</p>
            <p><strong>{Person.profession}</strong></p>
          </div>
        )}
      </div>
    );
  }
}

export default App;