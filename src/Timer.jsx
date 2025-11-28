import { Component } from "react";

export default class Timer extends Component {
    constructor(props) {
        super(props);

        this.state = {
            time: new Date().toLocaleTimeString()
        }
    }

    componentDidMount() {
        this.timerID = setInterval(() => this.tick(), 1000)
    }

    componentWillUnmount() {
        clearInterval(this.timerID)
    }

    tick() {
        this.setState({time: new Date().toLocaleTimeString()})
    }

    render() {
        return (
            <div className="Timer">
                <h1>{this.state.time}</h1>
            </div>
        )
    }
}