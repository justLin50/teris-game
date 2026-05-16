import GameConfig from "./GameConfig";
import { Square } from "./Square";
import { SquareGroup } from "./SquareGroup";
import { TerisRule } from "./TerusRule";
import { GameStatus, GameViewer, MoveDirection } from "./types";
import { createTeris } from "./viewer/Teris";

export class Game {
    // 游戏状态
    private _gameStatus: GameStatus = GameStatus.init

    // 当前玩家操作的方块
    private _curTeris?: SquareGroup

    // 下一个方块
    private _nextTeris: SquareGroup

    // 
    private _time?: number = 0

    // 自动下落的间隔时间
    private _duration: number

    // 当前游戏中已存在的方块
    private _exits: Square[] = []

    // 游戏积分
    private _score: number = 0;


    constructor(private _viewer: GameViewer) {
        this._duration = GameConfig.levels[0].duration
        // 解决ts报错 没有实际意义
        this._nextTeris = createTeris({ x: 0, y: 0 })
        this.createNextTeris()
        this._viewer.init(this)
        this._viewer.showScore(this.score)
    }

    // 设置中心点坐标，以达到方块出现在区域的中上位置
    private reSetCenterPoint(width: number, teris: SquareGroup) {
        const x = Math.ceil(width / 2) - 1
        const y = 0
        teris.centerPoint = { x, y }
        while (teris.squares.some(i => i.point.y < 0)) {
            teris.centerPoint = {
                x: teris.centerPoint.x,
                y: teris.centerPoint.y + 1
            }
        }
    }

    public get gameStatus() {
        return this._gameStatus
    }

    private createNextTeris() {
        this._nextTeris = createTeris({ x: 0, y: 0 })
        this.reSetCenterPoint(GameConfig.nexSize.width, this._nextTeris)
        this._viewer.showNext(this._nextTeris)
    }


    private init() {
        this._exits.forEach(sq => {
            sq.viewer.remove()
        })
        this._exits = [];
        this._curTeris = undefined
        this._score = 0
        this.createNextTeris()
    }

    // 游戏开始
    start() {
        if (this._gameStatus === GameStatus.playing) {
            return
        }

        if (this._gameStatus === GameStatus.gameover) {
            this.init()
        }
        this._gameStatus = GameStatus.playing

        // 把当前方块开始往下落
        if (!this._curTeris) {
            this.switchTeris()
        }
        this.autoDrop()
        this._viewer.onGameStart()
    }

    // 游戏暂停
    pause() {
        if (this._gameStatus === GameStatus.playing) {
            this._gameStatus = GameStatus.pause
            clearInterval(this._time)
            this._time = undefined
        }
        this._viewer.onGamePause()
    }

    controlLeft() {
        if (this._curTeris && this._gameStatus === GameStatus.playing) {
            TerisRule.move(this._curTeris, MoveDirection.left, this._exits)
        }
    }

    controlRight() {
        if (this._curTeris && this._gameStatus === GameStatus.playing) {
            TerisRule.move(this._curTeris, MoveDirection.right, this._exits)
        }
    }
    controlDown() {
        if (this._curTeris && this._gameStatus === GameStatus.playing) {
            TerisRule.moveDirectly(this._curTeris, MoveDirection.down, this._exits)
            this.hitBottom()
        }
    }

    controlRotate() {
        if (this._curTeris && this._gameStatus === GameStatus.playing) {
            TerisRule.rotate(this._curTeris, this._exits)
        }
    }

    // 方块切换
    private switchTeris() {
        this._curTeris = this._nextTeris
        this._curTeris.squares.forEach(sq => {
            if (sq.viewer) {
                sq.viewer.remove()
            }
        })
        this.reSetCenterPoint(GameConfig.panelSize.width, this._curTeris)
        // 下一个方块出现时，如果已经和当前的方块重叠，说明游戏结束了
        if (!TerisRule.canIMove(this._curTeris.shape, this._curTeris.centerPoint, this._exits)) {
            this._gameStatus = GameStatus.gameover
            clearInterval(this._time)
            this._time = undefined
            this._viewer.onGameOver()
            return
        }
        this.createNextTeris()
        this._viewer.switch(this._curTeris)
    }

    // 方块自动下落
    private autoDrop() {
        if (this._time || this._gameStatus !== GameStatus.playing) {
            return
        }
        this._time = setInterval(() => {
            if (this._curTeris) {
                const res = TerisRule.move(this._curTeris, MoveDirection.down, this._exits)
                if (!res) {
                    this.hitBottom()
                }
            }
        }, this._duration)
    }

    // 方块触底
    private hitBottom() {
        // 将当前的方块加入到已存在的数组里
        this._exits = this._exits.concat(...this._curTeris!.squares)
        const num = TerisRule.deleteSquire(this._exits)
        this.addScore(num)
        this.switchTeris()
    }

    // 添加游戏积分
    addScore(num: number) {
        this.score += num * 10
    }

    public get score() {
        return this._score
    }

    public set score(val: number) {
        this._score = val
        this._viewer.showScore(this._score)
        const level = GameConfig.levels.filter(it => it.score <= val).pop()!;
        if (this._duration === level.duration) {
            return
        }
        this._duration = level.duration
        if (this._time) {
            clearInterval(this._time)
            this._time = undefined
            this.autoDrop()
        }
    }
}