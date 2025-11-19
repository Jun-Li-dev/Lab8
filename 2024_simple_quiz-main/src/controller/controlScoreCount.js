import MyState from "../model/MyState";

class ControlScoreCount {
    constructor() {
        // Singleton: shared across all instances
        if (!ControlScoreCount.sharedState) {
            ControlScoreCount.sharedState = new MyState();
        }
        this.my_state = ControlScoreCount.sharedState;
    }

    incrementScore() {
        this.my_state.my_score += 1;
    }

    incrementCount() {
        this.my_state.my_count += 1;
    }

    getScore() {
        return this.my_state.my_score;
    }

    getCount() {
        return this.my_state.my_count;
    }

    reset() {
        this.my_state.reset();
    }
}

export default ControlScoreCount;
