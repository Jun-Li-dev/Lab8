import React from 'react';
import quizPageStyle from '../QuizPageStyle';
import ControlScoreCount from '../controller/controlScoreCount';
import my_questions from '../model/basic_questions.json';

class Quiz extends React.Component {
    constructor(props) {
        super(props);
        this.controller = new ControlScoreCount();
        this.controller.reset(); // reset for each new quiz

        this.state = {
            feedback: "",
            score: 0,
            count: 0
        };
    }

    handleAnswer = (questId, ans) => {
        let correctAnswerObj = my_questions
            .find(q => q.id === questId)
            .answers
            .find(a => a.isCorrect === true);

        if (ans.isCorrect) {
            this.controller.incrementScore();
            this.controller.incrementCount();
            this.setState({
                feedback: `Correct! Score: ${this.controller.getScore()}/${this.controller.getCount()}`,
                score: this.controller.getScore(),
                count: this.controller.getCount()
            });
        } else {
            this.controller.incrementCount();
            this.setState({
                feedback: `Wrong! Correct answer: ${correctAnswerObj.answer}\nScore: ${this.controller.getScore()}/${this.controller.getCount()}`,
                score: this.controller.getScore(),
                count: this.controller.getCount()
            });
        }
    };

    handleDone = () => {
        this.props.goHome({
            score: this.state.score,
            count: this.state.count
        });
        this.controller.reset();
        this.setState({ feedback: "", score: 0, count: 0 });
    };

    render() {
        return (
            <div data-testid="quiz-page" style={quizPageStyle}>
                <h1>My Questions</h1>

                {my_questions.map((quest) => (
                    <div key={quest.id}>
                        <h2>{quest.question}</h2>
                        {quest.answers.map((ans, index) => (
                            <div key={index}>
                                <label>
                                    <input
                                        type="radio"
                                        name={`q-${quest.id}`}
                                        data-testid={`q-${quest.id}-ans-${index}`}
                                        onChange={() => this.handleAnswer(quest.id, ans)}
                                    />
                                    {ans.answer}
                                </label>
                            </div>
                        ))}
                    </div>
                ))}

                <div>
                    <p data-testid="feedback">{this.state.feedback}</p>
                    <p data-testid="current-score">{this.state.score}/{this.state.count}</p>
                </div>

                <button data-testid="done-button" onClick={this.handleDone}>Done</button>
            </div>
        );
    }
}

export default Quiz;
