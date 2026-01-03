import React, { Component } from "react";
import Profile from "./Profile";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "Ikenna iwu",
        bio: "React developer learning debugging with React DevTools.",
        imgSrc:
          "https://images.unsplash.com/photo-1502764613149-7f1d229e230f?auto=format&fit=crop&w=150&q=80",
        profession: "Frontend Developer",
      },
      shows: false,
      timeSinceMount: 0,
    };
  }

  // Lifecycle method
  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState({
        timeSinceMount: this.state.timeSinceMount + 1,
      });
    }, 1000);
  }

  // Cleanup
  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  // Toggle profile visibility
  toggleShow = () => {
    this.setState({
      shows: !this.state.shows,
    });
  };

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h1>React Debugging Checkpoint</h1>

        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {/* Conditional Rendering */}
        {shows && <Profile person={person} />}

        <p style={{ marginTop: "20px" }}>
          Component mounted for: {timeSinceMount} seconds
        </p>
      </div>
    );
  }
}

export default App;
