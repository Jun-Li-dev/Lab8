import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import App from './App';
import Quiz from './components/Quiz';
import ControlScoreCount from './controller/controlScoreCount';

describe('Quiz app tests', () => {

    test('Quiz renders and shows questions', () => {
        render(<Quiz goHome={() => {}} />);
        expect(screen.getByTestId('quiz-page')).toBeInTheDocument();

        // confirm first question text from JSON
        expect(screen.getByText(/What is the capital of Connecticut/i)).toBeInTheDocument();
    });

    test('Correct answer shows correct feedback and updates score', () => {
        render(<Quiz goHome={() => {}} />);

        // select first question correct answer (Hartford)
        act(() => {
            fireEvent.click(screen.getByTestId('q-1-ans-2'));
        });

        // feedback should show "Correct!"
        expect(screen.getByTestId('feedback').textContent)
            .toMatch(/Correct! Score: 1\/1/);

        // score UI should update too
        expect(screen.getByTestId('current-score').textContent)
            .toBe('1/1');
    });

    test('Full flow: start quiz, answer, done returns to home w/ last score', () => {
        render(<App />);

        // start quiz
        act(() => {
            fireEvent.click(screen.getByTestId('start-button'));
        });

        // select correct answer for first question
        act(() => {
            fireEvent.click(screen.getByTestId('q-1-ans-2'));
        });

        // done button
        act(() => {
            fireEvent.click(screen.getByTestId('done-button'));
        });

        // last attempt score should show on Home page
        expect(screen.getByTestId('last-attempt').textContent)
            .toMatch(/Last Score:\s*1\/1/);
    });

    test('ControlScoreCount incrementScore increases score', () => {
        const controller = new ControlScoreCount();
        controller.reset();

        expect(controller.getScore()).toBe(0);
        controller.incrementScore();
        expect(controller.getScore()).toBe(1);
    });

    test('ControlScoreCount incrementCount increases count', () => {
        const controller = new ControlScoreCount();
        controller.reset();

        expect(controller.getCount()).toBe(0);
        controller.incrementCount();
        expect(controller.getCount()).toBe(1);
    });

});
