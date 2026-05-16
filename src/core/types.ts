import { Game } from "./Game"
import { SquareGroup } from "./SquareGroup"

export interface Point {
    readonly x: number
    readonly y: number
}


// 显示和隐藏方块的接口
export interface IViewer {
    show(): void,
    remove(): void
}

// 方块的形状
export type Shape = Point[]


export enum MoveDirection {
    left,
    right,
    down
}

export enum GameStatus {
    init,
    playing,
    pause,
    gameover
}

export interface GameViewer {
    // 显示下一个方块对象
    showNext(teris: SquareGroup): void;

    // 切换的方块对象
    switch(teris: SquareGroup,): void;

    // 完成界面初始化
    init(game: Game): void;

    showScore(score: number): void;

    onGamePause(): void;

    onGameStart(): void;

    onGameOver(): void;
}

